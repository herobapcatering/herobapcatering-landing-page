import { NextRequest, NextResponse } from "next/server";

/**
 * POST /api/register
 * Pre-launch lead registration endpoint.
 *
 * Data flow: Browser → /api/register (this file) → Google Apps Script → Google Sheets
 *
 * Security notes:
 *  - GOOGLE_APPS_SCRIPT_URL and GOOGLE_APPS_SCRIPT_SECRET are server-only env vars.
 *    They are never exposed to the client bundle, analytics, or logs.
 *  - PII (name, Instagram username) is never written to server logs.
 *  - The shared secret is sent only in the server-to-server request body, not in
 *    client responses, error messages, or HTTP headers visible to the browser.
 *
 * Rate limiting note:
 *  The in-memory Map below is a temporary safeguard suitable for development and
 *  low-traffic pre-launch use.  On Vercel, each serverless invocation may run in a
 *  separate isolate, so the Map does NOT persist across requests in production.
 *  Before public launch, replace this with a persistent store such as Upstash Redis
 *  (use @upstash/ratelimit) or Vercel KV.  Alternatively, enable Vercel's built-in
 *  WAF/bot protection to block abusive traffic at the edge before it reaches this
 *  function.
 */

// ─── In-memory rate limiter (not persistent on Vercel serverless) ─────────────
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
// Development allows more requests per window so automated tests don't self-block.
const RATE_LIMIT_MAX = process.env.NODE_ENV === "production" ? 5 : 20;

function getClientIp(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  if (!record || now > record.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (record.count >= RATE_LIMIT_MAX) return false;
  record.count++;
  return true;
}

// ─── Input helpers ────────────────────────────────────────────────────────────
function sanitizeString(value: unknown, maxLen = 200): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (trimmed.length === 0) return null;
  return trimmed.slice(0, maxLen);
}

/** Strip query parameters from a referrer URL to avoid capturing PII. */
function sanitizeReferrer(raw: string): string {
  try {
    const url = new URL(raw);
    return `${url.origin}${url.pathname}`;
  } catch {
    return "direct";
  }
}

function normalizeInstagram(username: string): string {
  const stripped = username.trim().startsWith("@")
    ? username.trim().slice(1)
    : username.trim();
  return stripped.toLowerCase();
}

function validateInstagram(username: string): boolean {
  // 1–30 chars; letters, digits, underscores, periods; no consecutive/trailing dots
  return /^(?!.*\.\.)(?!.*\.$)[a-zA-Z0-9._]{1,30}$/.test(username);
}

// ─── Apps Script response shape ───────────────────────────────────────────────
interface AppsScriptResponse {
  success: boolean;
  duplicate?: boolean;
  code?: string;
}

// ─── Main handler ─────────────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  // ── 1. Rate limiting ──────────────────────────────────────────────────────
  const ip = getClientIp(request);
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { success: false, message: "Terlalu banyak permintaan. Coba lagi nanti." },
      { status: 429 }
    );
  }

  // ── 2. Parse body ─────────────────────────────────────────────────────────
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Format data tidak valid." },
      { status: 400 }
    );
  }

  // ── 3. Validate required fields ───────────────────────────────────────────
  const fullName = sanitizeString(body.fullName, 100);
  if (!fullName || fullName.length < 2) {
    return NextResponse.json(
      { success: false, message: "Nama tidak valid." },
      { status: 400 }
    );
  }

  const rawUsername = sanitizeString(body.instagramUsername, 32);
  if (!rawUsername) {
    return NextResponse.json(
      { success: false, message: "Username Instagram wajib diisi." },
      { status: 400 }
    );
  }
  const instagramUsername = normalizeInstagram(rawUsername);
  if (!validateInstagram(instagramUsername)) {
    return NextResponse.json(
      { success: false, message: "Username Instagram tidak valid." },
      { status: 400 }
    );
  }

  // Consent must be strictly boolean true as parsed from JSON
  if (body.consent !== true) {
    return NextResponse.json(
      { success: false, message: "Persetujuan privasi diperlukan." },
      { status: 400 }
    );
  }

  // Validate consentVersion against the current expected version
  const EXPECTED_CONSENT_VERSION = "1.0";
  const consentVersion = sanitizeString(body.consentVersion, 10);
  if (consentVersion !== EXPECTED_CONSENT_VERSION) {
    return NextResponse.json(
      { success: false, message: "Versi persetujuan tidak valid." },
      { status: 400 }
    );
  }

  // ── 4. Sanitize optional metadata (non-PII campaign data) ─────────────────
  const utmSource   = sanitizeString(body.utmSource,   100) ?? null;
  const utmMedium   = sanitizeString(body.utmMedium,   100) ?? null;
  const utmCampaign = sanitizeString(body.utmCampaign, 200) ?? null;
  const utmContent  = sanitizeString(body.utmContent,  200) ?? null;
  const utmTerm     = sanitizeString(body.utmTerm,     200) ?? null;
  const landingPage = sanitizeString(body.landingPage, 300) ?? "/";

  // source: prefer utm_source; fall back to sanitized referrer (query params stripped)
  const rawSource = sanitizeString(body.source, 300);
  const source =
    utmSource ??
    (rawSource && rawSource !== "direct" ? sanitizeReferrer(rawSource) : "direct");

  // ── 5. Environment guard (after validation so invalid inputs still get 400) ─
  const appsScriptUrl    = process.env.GOOGLE_APPS_SCRIPT_URL;
  const appsScriptSecret = process.env.GOOGLE_APPS_SCRIPT_SECRET;

  if (
    !appsScriptUrl ||
    !appsScriptSecret ||
    appsScriptUrl.includes("YOUR_DEPLOYMENT_ID") ||
    appsScriptSecret === "your_secret_here"
  ) {
    console.error("[register] Missing or unconfigured env: GOOGLE_APPS_SCRIPT_URL / GOOGLE_APPS_SCRIPT_SECRET");
    return NextResponse.json(
      { success: false, message: "Layanan pendaftaran belum dikonfigurasi. Hubungi admin." },
      { status: 503 }
    );
  }

  // ── 6. Forward to Google Apps Script ──────────────────────────────────────
  const payload = {
    secret: appsScriptSecret, // server-to-server auth; never forwarded to client
    fullName,
    instagramUsername,
    consent: true,
    consentVersion,
    source,
    utmSource,
    utmMedium,
    utmCampaign,
    utmContent,
    utmTerm,
    landingPage,
    submittedAt: new Date().toISOString(),
  };

  let gasResult: AppsScriptResponse;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10_000); // 10 s

    const gasResponse = await fetch(appsScriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow", // Apps Script returns a 302 → follow to actual JSON response
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const contentType = gasResponse.headers.get("content-type") ?? "";
    if (!contentType.includes("application/json")) {
      console.error("[register] Apps Script returned non-JSON response, status:", gasResponse.status);
      return NextResponse.json(
        { success: false, message: "Terjadi kesalahan pada server. Silakan coba lagi." },
        { status: 502 }
      );
    }

    gasResult = (await gasResponse.json()) as AppsScriptResponse;
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      console.error("[register] Apps Script request timed out");
      return NextResponse.json(
        { success: false, message: "Permintaan timeout. Silakan coba lagi." },
        { status: 504 }
      );
    }
    console.error("[register] Network error reaching Apps Script");
    return NextResponse.json(
      { success: false, message: "Gagal menghubungi server. Periksa koneksi dan coba lagi." },
      { status: 502 }
    );
  }

  // ── 7. Interpret Apps Script response ─────────────────────────────────────
  if (!gasResult.success) {
    const code = gasResult.code ?? "SERVER_ERROR";
    console.error("[register] Apps Script reported failure, code:", code);

    const messageMap: Record<string, string> = {
      UNAUTHORIZED: "Autentikasi gagal.",
      INVALID_DATA: "Data tidak valid. Periksa kembali formulir kamu.",
      BUSY:         "Server sedang sibuk. Silakan coba lagi dalam beberapa saat.",
      SERVER_ERROR: "Terjadi kesalahan pada server. Silakan coba lagi.",
    };

    return NextResponse.json(
      { success: false, message: messageMap[code] ?? "Terjadi kesalahan. Silakan coba lagi." },
      { status: 500 }
    );
  }

  // ── 8. Return result to frontend ───────────────────────────────────────────
  /**
   * Membership-enumeration trade-off:
   *   Exposing `isNewLead` lets the frontend fire `generate_lead` only for
   *   genuinely new registrations, which is correct analytics behaviour.
   *   It technically reveals that a given username is already on the waitlist.
   *   This is an acceptable trade-off for a pre-launch marketing context: the
   *   form is not an authentication flow, the username is self-supplied, and
   *   there is no meaningful security gain in hiding waitlist membership.
   *   If the form later becomes an authentication or login mechanism, remove
   *   `isNewLead` and always return a generic success response.
   */
  const isDuplicate = gasResult.duplicate === true;

  return NextResponse.json(
    {
      success: true,
      isNewLead: !isDuplicate, // true = new row written; false = already registered
      message: "Pendaftaran berhasil!",
    },
    { status: isDuplicate ? 200 : 201 }
  );
}
