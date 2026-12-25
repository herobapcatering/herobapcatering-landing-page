"use client";

import React, { useState, useRef, useCallback } from "react";
import { SITE_CONFIG } from "@/lib/config";
import { trackFormStart, trackGenerateLead } from "@/lib/analytics";

type FormState = "idle" | "loading" | "success" | "error";

interface FormData {
  fullName: string;
  instagramUsername: string;
  consent: boolean;
}

interface FormErrors {
  fullName?: string;
  instagramUsername?: string;
  consent?: string;
  general?: string;
}

function normalizeInstagram(value: string): string {
  const t = value.trim();
  return t.startsWith("@") ? t.slice(1) : t;
}

function validateInstagram(username: string): boolean {
  return /^(?!.*\.\.)(?!.*\.$)[a-zA-Z0-9._]{1,30}$/.test(
    normalizeInstagram(username)
  );
}

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {};
  const name = data.fullName.trim();
  if (!name) errors.fullName = "Nama lengkap wajib diisi.";
  else if (name.length < 2) errors.fullName = "Nama minimal 2 karakter.";
  else if (name.length > 100) errors.fullName = "Nama maksimal 100 karakter.";
  const ig = data.instagramUsername.trim();
  if (!ig) errors.instagramUsername = "Username Instagram wajib diisi.";
  else if (!validateInstagram(ig))
    errors.instagramUsername =
      "Username tidak valid. Gunakan huruf, angka, titik, atau underscore (maks. 30 karakter).";
  if (!data.consent)
    errors.consent = "Kamu harus menyetujui Kebijakan Privasi untuk mendaftar.";
  return errors;
}

export function PrelaunchSection() {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    instagramUsername: "",
    consent: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [formState, setFormState] = useState<FormState>("idle");
  const [hasStarted, setHasStarted] = useState(false);
  const submitLock = useRef(false);
  const errorRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const handleFirstInteraction = useCallback(() => {
    if (!hasStarted) {
      setHasStarted(true);
      trackFormStart();
    }
  }, [hasStarted]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFirstInteraction();
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name as keyof FormErrors])
      setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitLock.current || formState === "loading") return;
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setTimeout(() => errorRef.current?.focus(), 50);
      return;
    }
    submitLock.current = true;
    setFormState("loading");
    setErrors({});
    try {
      const urlParams = new URLSearchParams(window.location.search);
      let sanitizedSource = "direct";
      if (urlParams.get("utm_source")) {
        sanitizedSource = urlParams.get("utm_source")!;
      } else if (document.referrer) {
        try {
          const ref = new URL(document.referrer);
          sanitizedSource = `${ref.origin}${ref.pathname}`;
        } catch {
          sanitizedSource = "direct";
        }
      }
      const payload = {
        fullName: formData.fullName.trim(),
        instagramUsername: normalizeInstagram(formData.instagramUsername).toLowerCase(),
        consent: formData.consent,
        consentVersion: SITE_CONFIG.consentVersion,
        source: sanitizedSource,
        utmSource: urlParams.get("utm_source") ?? null,
        utmMedium: urlParams.get("utm_medium") ?? null,
        utmCampaign: urlParams.get("utm_campaign") ?? null,
        utmContent: urlParams.get("utm_content") ?? null,
        utmTerm: urlParams.get("utm_term") ?? null,
        landingPage: window.location.pathname,
      };
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (response.ok && result.success) {
        if (result.isNewLead === true) {
          trackGenerateLead();
        }
        setFormState("success");
        setTimeout(() => successRef.current?.focus(), 50);
      } else if (response.status === 429) {
        setErrors({ general: "Terlalu banyak percobaan. Mohon tunggu sebentar." });
        setFormState("error");
      } else {
        setErrors({ general: result.message || "Terjadi kesalahan. Silakan coba lagi." });
        setFormState("error");
      }
    } catch {
      setErrors({ general: "Koneksi bermasalah. Periksa internet kamu dan coba lagi." });
      setFormState("error");
    } finally {
      submitLock.current = false;
      setFormState((prev) => (prev === "loading" ? "error" : prev));
    }
  };

  /* ── Success state ── */
  if (formState === "success") {
    return (
      <section id="daftar" className="scroll-mt-24 bg-[#F8F4EF] py-8 md:py-10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div
            ref={successRef}
            tabIndex={-1}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-10 text-center focus-visible:outline-none"
            role="status"
            aria-live="polite"
          >
            <div className="w-16 h-16 rounded-full bg-[#96A61F]/15 flex items-center justify-center mx-auto mb-5">
              <svg
                className="w-8 h-8 text-[#96A61F]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h2 className="font-heading font-bold text-2xl text-[#343B43] mb-3">
              Pendaftaran Berhasil!
            </h2>
            <p className="text-[#4A4A6A] text-base leading-relaxed mb-6">
              Kamu sudah masuk daftar pre-launch HEROBAP.{" "}
              <strong>Pantau Instagram kami</strong> untuk kabar berikutnya.
            </p>
            <a
              href="https://www.instagram.com/herobap.id"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
              Ikuti @herobap.id
            </a>
          </div>
        </div>
      </section>
    );
  }

  /* ── Form state ── */
  return (
    <section id="daftar" className="scroll-mt-24 bg-[#F8F4EF] py-8 md:py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

        {/* Card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-6 py-6 md:px-8 md:py-8">

          {/* Card header */}
          <div className="mb-5">
            <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#0A5DA6]/10 text-[#0A5DA6]">
              Pre-Launch
            </span>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-[#0A5DA6] leading-tight mb-2">
              SIAPKAN PERJALANANMU
            </h2>
            <p className="text-[#4A4A6A] text-base leading-relaxed">
              Jadilah yang pertama! Daftar &amp; nikmati promo eksklusif pre-launch.
            </p>
          </div>

          {/* General error */}
          {errors.general && (
            <div
              ref={errorRef}
              tabIndex={-1}
              role="alert"
              aria-live="assertive"
              className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-3 focus-visible:outline-none"
            >
              <span aria-hidden="true">⚠️</span>
              <span>{errors.general}</span>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            noValidate
            aria-label="Formulir pendaftaran pre-launch HEROBAP"
          >
            {/* Fields: side-by-side on md+, stacked on mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">

              {/* Nama Lengkap */}
              <div>
                <label
                  htmlFor="pl-fullName"
                  className="block text-sm font-semibold text-[#343B43] mb-1.5"
                >
                  Nama Lengkap{" "}
                  <span className="text-red-500" aria-label="wajib diisi">*</span>
                </label>
                <input
                  id="pl-fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Nama lengkap kamu"
                  maxLength={100}
                  aria-required="true"
                  aria-invalid={!!errors.fullName}
                  aria-describedby={errors.fullName ? "pl-fullName-error" : undefined}
                  className={`w-full px-4 py-3 rounded-xl border text-[#343B43] placeholder-gray-400 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 transition-all text-sm ${
                    errors.fullName
                      ? "border-red-400 focus:ring-red-300"
                      : "border-gray-200 focus:ring-[#0A5DA6]/30 focus:border-[#0A5DA6]"
                  }`}
                />
                {errors.fullName && (
                  <p
                    id="pl-fullName-error"
                    role="alert"
                    className="mt-1.5 text-xs text-red-600 flex items-center gap-1"
                  >
                    <span aria-hidden="true">⚠️</span>
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Username Instagram */}
              <div>
                <label
                  htmlFor="pl-instagramUsername"
                  className="block text-sm font-semibold text-[#343B43] mb-1.5"
                >
                  Username Instagram{" "}
                  <span className="text-red-500" aria-label="wajib diisi">*</span>
                </label>
                <div className="relative">
                  <span
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium select-none text-sm"
                    aria-hidden="true"
                  >
                    @
                  </span>
                  <input
                    id="pl-instagramUsername"
                    name="instagramUsername"
                    type="text"
                    autoComplete="username"
                    value={formData.instagramUsername}
                    onChange={handleChange}
                    placeholder="username kamu"
                    maxLength={31}
                    aria-required="true"
                    aria-invalid={!!errors.instagramUsername}
                    aria-describedby={
                      errors.instagramUsername
                        ? "pl-instagram-error"
                        : "pl-instagram-hint"
                    }
                    className={`w-full pl-9 pr-4 py-3 rounded-xl border text-[#343B43] placeholder-gray-400 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 transition-all text-sm ${
                      errors.instagramUsername
                        ? "border-red-400 focus:ring-red-300"
                        : "border-gray-200 focus:ring-[#0A5DA6]/30 focus:border-[#0A5DA6]"
                    }`}
                  />
                </div>
                {!errors.instagramUsername && (
                  <p id="pl-instagram-hint" className="mt-1 text-xs text-gray-500">
                    Boleh dengan atau tanpa @
                  </p>
                )}
                {errors.instagramUsername && (
                  <p
                    id="pl-instagram-error"
                    role="alert"
                    className="mt-1.5 text-xs text-red-600 flex items-center gap-1"
                  >
                    <span aria-hidden="true">⚠️</span>
                    {errors.instagramUsername}
                  </p>
                )}
              </div>
            </div>

            {/* Consent */}
            <div className="mb-4">
              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative mt-0.5 flex-shrink-0">
                  <input
                    type="checkbox"
                    id="pl-consent"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleChange}
                    aria-required="true"
                    aria-invalid={!!errors.consent}
                    aria-describedby={errors.consent ? "pl-consent-error" : undefined}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                      formData.consent
                        ? "bg-[#0A5DA6] border-[#0A5DA6]"
                        : errors.consent
                        ? "border-red-400 bg-red-50"
                        : "border-gray-300 bg-white group-hover:border-[#0A5DA6]"
                    }`}
                    aria-hidden="true"
                  >
                    {formData.consent && (
                      <svg
                        className="w-3 h-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </div>
                </div>
                <span className="text-sm text-[#4A4A6A] leading-relaxed">
                  Dengan mendaftar, kamu menyetujui{" "}
                  <a
                    href={SITE_CONFIG.privacyPolicyUrl}
                    className="text-[#0A5DA6] font-semibold underline underline-offset-2 hover:text-[#0A5DA6]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5DA6] rounded"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Kebijakan Privasi
                  </a>{" "}
                  kami dan penggunaan username Instagram kamu untuk keperluan
                  follow-up pre-launch.
                </span>
              </label>
              {errors.consent && (
                <p
                  id="pl-consent-error"
                  role="alert"
                  className="mt-2 text-sm text-red-600 flex items-center gap-1"
                >
                  <span aria-hidden="true">⚠️</span>
                  {errors.consent}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={formState === "loading"}
              aria-busy={formState === "loading"}
              className="w-full px-6 py-4 rounded-xl bg-[#F2CE1B] text-[#343B43] font-semibold text-base cursor-pointer hover:bg-[#e0be0f] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2CE1B] focus-visible:ring-offset-2 transition-all flex items-center justify-center gap-2"
            >
              {formState === "loading" && (
                <svg
                  className="animate-spin h-4 w-4 text-[#343B43]"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
              )}
              {formState === "loading" ? "Mendaftarkan..." : "Daftar Pre-Launch"}
            </button>

            <p className="mt-4 text-center text-xs text-gray-400">
              Data kamu aman bersama kami. Tidak ada spam.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}