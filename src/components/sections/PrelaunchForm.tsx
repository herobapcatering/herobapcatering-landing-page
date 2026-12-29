"use client";

import React, { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/Button";
import { SectionWrapper, Container, SectionHeader } from "@/components/ui/SectionWrapper";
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
  const trimmed = value.trim();
  return trimmed.startsWith("@") ? trimmed.slice(1) : trimmed;
}

function validateInstagram(username: string): boolean {
  // Instagram username: 1–30 chars, letters/numbers/underscores/periods, no double dots
  const normalized = normalizeInstagram(username);
  return /^(?!.*\.\.)(?!.*\.$)[a-zA-Z0-9._]{1,30}$/.test(normalized);
}

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {};

  const name = data.fullName.trim();
  if (!name) {
    errors.fullName = "Nama lengkap wajib diisi.";
  } else if (name.length < 2) {
    errors.fullName = "Nama minimal 2 karakter.";
  } else if (name.length > 100) {
    errors.fullName = "Nama maksimal 100 karakter.";
  } else if (/^\s+$/.test(data.fullName)) {
    errors.fullName = "Nama tidak boleh hanya spasi.";
  }

  const ig = data.instagramUsername.trim();
  if (!ig) {
    errors.instagramUsername = "Username Instagram wajib diisi.";
  } else if (!validateInstagram(ig)) {
    errors.instagramUsername =
      "Username Instagram tidak valid. Gunakan huruf, angka, titik, atau underscore (maks. 30 karakter).";
  }

  if (!data.consent) {
    errors.consent = "Kamu harus menyetujui Kebijakan Privasi untuk mendaftar.";
  }

  return errors;
}

export function PrelaunchForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    instagramUsername: "",
    consent: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [formState, setFormState] = useState<FormState>("idle");
  const [hasStartedForm, setHasStartedForm] = useState(false);
  const submitLock = useRef(false);
  const errorRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const handleFirstInteraction = useCallback(() => {
    if (!hasStartedForm) {
      setHasStartedForm(true);
      trackFormStart();
    }
  }, [hasStartedForm]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    handleFirstInteraction();
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    // Clear field-specific error on change
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitLock.current || formState === "loading") return;

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      // Focus first error
      setTimeout(() => {
        errorRef.current?.focus();
      }, 50);
      return;
    }

    submitLock.current = true;
    setFormState("loading");
    setErrors({});

    try {
      // Collect UTM params (no PII to analytics)
      const urlParams = new URLSearchParams(window.location.search);
      const payload = {
        fullName: formData.fullName.trim(),
        instagramUsername: normalizeInstagram(formData.instagramUsername),
        consent: formData.consent,
        consentVersion: SITE_CONFIG.consentVersion,
        source: urlParams.get("utm_source") || document.referrer || "direct",
        utmSource: urlParams.get("utm_source") || null,
        utmMedium: urlParams.get("utm_medium") || null,
        utmCampaign: urlParams.get("utm_campaign") || null,
        utmContent: urlParams.get("utm_content") || null,
        landingPage: window.location.pathname,
      };

      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        // Only fire generate_lead after confirmed server success
        if (result.isNewLead === true) {
          trackGenerateLead();
        }
        setFormState("success");
        setTimeout(() => successRef.current?.focus(), 50);
      } else if (response.status === 429) {
        setErrors({
          general: "Terlalu banyak percobaan. Mohon tunggu sebentar dan coba lagi.",
        });
        setFormState("error");
      } else if (response.status === 409) {
        // Duplicate: don't leak whether user is already registered
        // Show success to avoid leaking list membershipA
        setFormState("success");
        setTimeout(() => successRef.current?.focus(), 50);
      } else {
        setErrors({
          general:
            result.message ||
            "Terjadi kesalahan. Silakan coba lagi dalam beberapa saat.",
        });
        setFormState("error");
      }
    } catch {
      setErrors({
        general:
          "Koneksi bermasalah. Periksa internet kamu dan coba lagi.",
      });
      setFormState("error");
    } finally {
      submitLock.current = false;
      if (formState !== "success") {
        setFormState((prev) => (prev === "loading" ? "error" : prev));
      }
    }
  };

  if (formState === "success") {
    return (
      <SectionWrapper id="daftar" bg="warm" className="py-16 md:py-20">
        <Container narrow>
          <div
            ref={successRef}
            tabIndex={-1}
            className="bg-white rounded-3xl shadow-xl p-8 md:p-12 text-center max-w-xl mx-auto focus-visible:outline-none"
            role="status"
            aria-live="polite"
          >
            <div className="w-20 h-20 rounded-full bg-[#DCF4A2] flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-10 h-10 text-[#96A61F]"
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
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-[#1C418C] mb-4">
              Pendaftaran Berhasil!
            </h2>
            <p className="text-[#4A4A6A] text-base md:text-lg leading-relaxed mb-6">
              Kamu sudah masuk daftar pre-launch HEROBAP.{" "}
              <strong>Pantau Instagram kami</strong> untuk kabar berikutnya.
            </p>
            <a
              href="https://www.instagram.com/herobap.id"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
              Ikuti @herobap.id
            </a>
          </div>
        </Container>
      </SectionWrapper>
    );
  }

  return (
    <SectionWrapper id="daftar" bg="warm" className="py-16 md:py-20">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Supporting content */}
          <div>
            <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#1C418C]/10 text-[#1C418C]">
              Pre-Launch
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-[#1A1A2E] mb-4 leading-tight">
              SIAPKAN{" "}
              <span className="text-[#1C418C]">PERJALANANMU</span>
            </h2>
            <p className="text-[#4A4A6A] text-lg mb-8 leading-relaxed">
              Jadilah yang pertama! Daftar sekarang dan nikmati promo eksklusif
              pre-launch HEROBAP di Bintaro.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: "🎉",
                  title: "Promo Eksklusif Pre-launch",
                  desc: "Nikmati penawaran spesial khusus pendaftar awal.",
                },
                {
                  icon: "📢",
                  title: "Notifikasi Pertama",
                  desc: "Jadilah yang pertama tahu saat HEROBAP resmi hadir.",
                },
                {
                  icon: "💬",
                  title: "Prioritas Konsultasi",
                  desc: "Akses prioritas saat layanan konsultasi dibuka.",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <span
                    className="text-2xl mt-0.5 flex-shrink-0"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <div>
                    <p className="font-semibold text-[#1A1A2E] text-sm">
                      {item.title}
                    </p>
                    <p className="text-[#4A4A6A] text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10">
            {/* General error */}
            {errors.general && (
              <div
                ref={errorRef}
                tabIndex={-1}
                role="alert"
                aria-live="assertive"
                className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-3 focus-visible:outline-none"
              >
                <svg
                  className="w-5 h-5 flex-shrink-0 mt-0.5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>{errors.general}</span>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Formulir pendaftaran pre-launch HEROBAP"
            >
              {/* Full Name */}
              <div className="mb-5">
                <label
                  htmlFor="fullName"
                  className="block text-sm font-semibold text-[#1A1A2E] mb-2"
                >
                  Nama Lengkap{" "}
                  <span className="text-red-500" aria-label="wajib diisi">
                    *
                  </span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Nama lengkap kamu"
                  maxLength={100}
                  aria-required="true"
                  aria-invalid={!!errors.fullName}
                  aria-describedby={errors.fullName ? "fullName-error" : undefined}
                  className={`w-full px-4 py-3 rounded-xl border text-[#1A1A2E] placeholder-gray-400 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                    errors.fullName
                      ? "border-red-400 focus:ring-red-300"
                      : "border-gray-200 focus:ring-[#1C418C]/30 focus:border-[#1C418C]"
                  }`}
                />
                {errors.fullName && (
                  <p
                    id="fullName-error"
                    role="alert"
                    className="mt-2 text-sm text-red-600 flex items-center gap-1"
                  >
                    <span aria-hidden="true">⚠️</span>
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Instagram Username */}
              <div className="mb-5">
                <label
                  htmlFor="instagramUsername"
                  className="block text-sm font-semibold text-[#1A1A2E] mb-2"
                >
                  Username Instagram{" "}
                  <span className="text-red-500" aria-label="wajib diisi">
                    *
                  </span>
                </label>
                <div className="relative">
                  <span
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium select-none"
                    aria-hidden="true"
                  >
                    @
                  </span>
                  <input
                    id="instagramUsername"
                    name="instagramUsername"
                    type="text"
                    autoComplete="username"
                    value={formData.instagramUsername}
                    onChange={handleChange}
                    placeholder="username_kamu"
                    maxLength={31}
                    aria-required="true"
                    aria-invalid={!!errors.instagramUsername}
                    aria-describedby={
                      errors.instagramUsername
                        ? "instagram-error"
                        : "instagram-hint"
                    }
                    className={`w-full pl-9 pr-4 py-3 rounded-xl border text-[#1A1A2E] placeholder-gray-400 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                      errors.instagramUsername
                        ? "border-red-400 focus:ring-red-300"
                        : "border-gray-200 focus:ring-[#1C418C]/30 focus:border-[#1C418C]"
                    }`}
                  />
                </div>
                {!errors.instagramUsername && (
                  <p
                    id="instagram-hint"
                    className="mt-1.5 text-xs text-gray-500"
                  >
                    Boleh dengan atau tanpa @
                  </p>
                )}
                {errors.instagramUsername && (
                  <p
                    id="instagram-error"
                    role="alert"
                    className="mt-2 text-sm text-red-600 flex items-center gap-1"
                  >
                    <span aria-hidden="true">⚠️</span>
                    {errors.instagramUsername}
                  </p>
                )}
              </div>

              {/* Consent */}
              <div className="mb-6">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative mt-0.5 flex-shrink-0">
                    <input
                      type="checkbox"
                      id="consent"
                      name="consent"
                      checked={formData.consent}
                      onChange={handleChange}
                      aria-required="true"
                      aria-invalid={!!errors.consent}
                      aria-describedby={errors.consent ? "consent-error" : undefined}
                      className="sr-only"
                    />
                    <div
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                        formData.consent
                          ? "bg-[#1C418C] border-[#1C418C]"
                          : errors.consent
                          ? "border-red-400 bg-red-50"
                          : "border-gray-300 bg-white group-hover:border-[#1C418C]"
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
                      className="text-[#1C418C] font-semibold underline underline-offset-2 hover:text-[#0A5DA6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C418C] rounded"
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
                    id="consent-error"
                    role="alert"
                    className="mt-2 text-sm text-red-600 flex items-center gap-1"
                  >
                    <span aria-hidden="true">⚠️</span>
                    {errors.consent}
                  </p>
                )}
              </div>

              {/* Submit */}
              <Button
                type="submit"
                size="lg"
                loading={formState === "loading"}
                disabled={formState === "loading"}
                className="w-full font-bold"
              >
                {formState === "loading" ? "Mendaftarkan..." : "Kirim"}
              </Button>

              <p className="mt-4 text-center text-xs text-gray-400 leading-relaxed">
                Data kamu aman bersama kami. Tidak ada spam.
              </p>
            </form>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
