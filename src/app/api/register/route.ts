import { NextRequest, NextResponse } from "next/server";

/**
 * POST /api/register
 * Pre-launch lead registration endpoint.
 * Stores lead data securely. PII is never sent to analytics.
 */

// Simple in-memory rate limiting (use Redis/Upstash in production)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX = 5; // 5 submissions per IP per window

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

  if (record.count >= RATE_LIMIT_MAX) {
    return false;
  }

  record.count++;
  return true;
}

function sanitizeString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  return value.trim().slice(0, 200);
}

function normalizeInstagram(username: string): string {
  const trimmed = username.trim();
  return trimmed.startsWith("@") ? trimmed.slice(1) : trimmed;
}

function validateInstagram(username: string): boolean {
  return /^(?!.*\.\.)(?!.*\.$)[a-zA-Z0-9._]{1,30}$/.test(username);
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);

    // Rate limiting
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { success: false, message: "Terlalu banyak permintaan. Coba lagi nanti." },
        { status: 429 }
      );
    }

    // Parse body
    let body: Record<string, unknown>;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Format data tidak valid." },
        { status: 400 }
      );
    }

    // Validate & sanitize inputs
    const fullName = sanitizeString(body.fullName);
    const rawUsername = sanitizeString(body.instagramUsername);
    const consentVersion = sanitizeString(body.consentVersion);

    if (!fullName || fullName.length < 2 || fullName.length > 100) {
      return NextResponse.json(
        { success: false, message: "Nama tidak valid." },
        { status: 400 }
      );
    }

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

    if (!consentVersion) {
      return NextResponse.json(
        { success: false, message: "Persetujuan privasi diperlukan." },
        { status: 400 }
      );
    }

    // Sanitize optional UTM fields (non-PII metadata)
    const utmSource = sanitizeString(body.utmSource)?.slice(0, 100) ?? null;
    const utmMedium = sanitizeString(body.utmMedium)?.slice(0, 100) ?? null;
    const utmCampaign = sanitizeString(body.utmCampaign)?.slice(0, 100) ?? null;
    const source = sanitizeString(body.source)?.slice(0, 200) ?? "direct";

    /**
     * DATABASE INTEGRATION POINT
     * Replace the console.log below with your actual DB insert.
     * Example with Supabase:
     *
     * const { data, error } = await supabase
     *   .from("leads")
     *   .insert({
     *     full_name: fullName,
     *     instagram_username: instagramUsername,
     *     consent_at: new Date().toISOString(),
     *     consent_version: consentVersion,
     *     source,
     *     utm_source: utmSource,
     *     utm_medium: utmMedium,
     *     utm_campaign: utmCampaign,
     *     status: "new",
     *   })
     *   .select("id")
     *   .single();
     *
     * if (error?.code === "23505") {
     *   // Duplicate — return 409 to trigger success state without leaking
     *   return NextResponse.json({ success: true }, { status: 409 });
     * }
     * if (error) throw error;
     * const leadId = data.id;
     */

    // --- Development / pre-Supabase mode: log and simulate success ---
    console.log("[HEROBAP Lead]", {
      fullName,
      instagramUsername,
      consentVersion,
      source,
      utmSource,
      utmMedium,
      utmCampaign,
      timestamp: new Date().toISOString(),
      status: "new",
    });

    // Simulate successful lead creation
    const leadId = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    return NextResponse.json(
      {
        success: true,
        leadId,
        message: "Pendaftaran berhasil!",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[HEROBAP Register Error]", err);
    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan pada server. Silakan coba lagi.",
      },
      { status: 500 }
    );
  }
}
