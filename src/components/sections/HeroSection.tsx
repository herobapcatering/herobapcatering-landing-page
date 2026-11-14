"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { SITE_CONFIG } from "@/lib/config";
import { trackHeroCtaClick, trackFormStart, trackGenerateLead } from "@/lib/analytics";

// ─── Hero background images ──────────────────────────────────────────────────
const HERO_IMAGES = [
  "/img/herosection/homedelivery.png",
  "/img/herosection/makansehat.jpg",
];

// ─── Inline PrelaunchForm logic ───────────────────────────────────────────────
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
  return /^(?!.*\.\.)(?!.*\.$)[a-zA-Z0-9._]{1,30}$/.test(normalizeInstagram(username));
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
  if (!data.consent) errors.consent = "Kamu harus menyetujui Kebijakan Privasi untuk mendaftar.";
  return errors;
}

// ─── Prelaunch form component (glass card) ───────────────────────────────────
function PrelaunchGlassForm() {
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
    if (!hasStarted) { setHasStarted(true); trackFormStart(); }
  }, [hasStarted]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFirstInteraction();
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    if (errors[name as keyof FormErrors]) setErrors((prev) => ({ ...prev, [name]: undefined }));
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

      // Sanitize referrer: strip query parameters to avoid capturing PII in
      // UTM-decorated or token-bearing referrer URLs.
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
        // Normalize: strip leading @, lowercase
        instagramUsername: normalizeInstagram(formData.instagramUsername).toLowerCase(),
        consent: formData.consent,          // boolean — validated server-side as strictly true
        consentVersion: SITE_CONFIG.consentVersion,
        source: sanitizedSource,
        utmSource:   urlParams.get("utm_source")   ?? null,
        utmMedium:   urlParams.get("utm_medium")   ?? null,
        utmCampaign: urlParams.get("utm_campaign") ?? null,
        utmContent:  urlParams.get("utm_content")  ?? null,
        utmTerm:     urlParams.get("utm_term")     ?? null,
        landingPage: window.location.pathname,
      };

      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        // Only fire generate_lead when the backend confirms a NEW row was written.
        // Do not fire for duplicates, errors, or any simulated success.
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

  // ── Glass card base classes ──
  const glassBase =
    "bg-white/15 backdrop-blur-md border border-white/30 rounded-3xl shadow-2xl p-7 md:p-8";

  if (formState === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className={`${glassBase} text-center focus-visible:outline-none`}
        role="status"
        aria-live="polite"
      >
        <div className="w-16 h-16 rounded-full bg-[#DCF4A2]/30 border border-[#DCF4A2]/60 flex items-center justify-center mx-auto mb-5">
          <svg className="w-8 h-8 text-[#DCF4A2]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-heading font-bold text-xl text-white mb-3">Pendaftaran Berhasil!</h3>
        <p className="text-white/80 text-sm leading-relaxed mb-5">
          Kamu sudah masuk daftar pre-launch HEROBAP.{" "}
          <strong className="text-[#DCF4A2]">Pantau Instagram kami</strong> untuk kabar berikutnya.
        </p>
        <a
          href="https://www.instagram.com/herobap.id"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-5 py-2.5 rounded-full font-semibold text-sm hover:opacity-90 transition-opacity"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
          </svg>
          Ikuti @herobap.id
        </a>
      </div>
    );
  }

  return (
    <div id="daftar" className={glassBase}>
      {/* Form header */}
      <div className="mb-5">
        <span className="inline-block mb-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#F2CE1B]/20 text-[#F2CE1B] border border-[#F2CE1B]/30">
          Pre-Launch
        </span>
        <h2 className="font-heading font-bold text-xl md:text-2xl text-white leading-tight">
          SIAPKAN <span className="text-[#F2CE1B]">PERJALANANMU</span>
        </h2>
        <p className="text-white/70 text-sm mt-1 leading-relaxed">
          Jadilah yang pertama! Daftar & nikmati promo eksklusif pre-launch.
        </p>
      </div>

      {/* General error */}
      {errors.general && (
        <div
          ref={errorRef}
          tabIndex={-1}
          role="alert"
          aria-live="assertive"
          className="mb-4 p-3 rounded-xl bg-red-500/20 border border-red-400/40 text-red-200 text-sm flex items-start gap-2 focus-visible:outline-none"
        >
          <span aria-hidden="true">⚠️</span>
          <span>{errors.general}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate aria-label="Formulir pendaftaran pre-launch HEROBAP">
        {/* Full Name */}
        <div className="mb-4">
          <label htmlFor="hero-fullName" className="block text-sm font-semibold text-white/90 mb-1.5">
            Nama Lengkap <span className="text-red-400" aria-label="wajib diisi">*</span>
          </label>
          <input
            id="hero-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Nama lengkap kamu"
            maxLength={100}
            aria-required="true"
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "hero-fullName-error" : undefined}
            className={`w-full px-4 py-2.5 rounded-xl border text-white placeholder-white/40 bg-white/10 backdrop-blur-sm focus:outline-none focus:ring-2 transition-all text-sm ${
              errors.fullName
                ? "border-red-400/60 focus:ring-red-400/40"
                : "border-white/25 focus:ring-[#F2CE1B]/50 focus:border-[#F2CE1B]/60"
            }`}
          />
          {errors.fullName && (
            <p id="hero-fullName-error" role="alert" className="mt-1.5 text-xs text-red-300 flex items-center gap-1">
              <span aria-hidden="true">⚠️</span>{errors.fullName}
            </p>
          )}
        </div>

        {/* Instagram Username */}
        <div className="mb-4">
          <label htmlFor="hero-instagramUsername" className="block text-sm font-semibold text-white/90 mb-1.5">
            Username Instagram <span className="text-red-400" aria-label="wajib diisi">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 font-medium select-none text-sm" aria-hidden="true">@</span>
            <input
              id="hero-instagramUsername"
              name="instagramUsername"
              type="text"
              autoComplete="username"
              value={formData.instagramUsername}
              onChange={handleChange}
              placeholder="username kamu"
              maxLength={31}
              aria-required="true"
              aria-invalid={!!errors.instagramUsername}
              aria-describedby={errors.instagramUsername ? "hero-instagram-error" : "hero-instagram-hint"}
              className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-white placeholder-white/40 bg-white/10 backdrop-blur-sm focus:outline-none focus:ring-2 transition-all text-sm ${
                errors.instagramUsername
                  ? "border-red-400/60 focus:ring-red-400/40"
                  : "border-white/25 focus:ring-[#F2CE1B]/50 focus:border-[#F2CE1B]/60"
              }`}
            />
          </div>
          {!errors.instagramUsername && (
            <p id="hero-instagram-hint" className="mt-1 text-xs text-white/40">Boleh dengan atau tanpa @</p>
          )}
          {errors.instagramUsername && (
            <p id="hero-instagram-error" role="alert" className="mt-1.5 text-xs text-red-300 flex items-center gap-1">
              <span aria-hidden="true">⚠️</span>{errors.instagramUsername}
            </p>
          )}
        </div>

        {/* Consent */}
        <div className="mb-5">
          <label className="flex items-start gap-3 cursor-pointer group">
            <div className="relative mt-0.5 flex-shrink-0">
              <input
                type="checkbox"
                id="hero-consent"
                name="consent"
                checked={formData.consent}
                onChange={handleChange}
                aria-required="true"
                aria-invalid={!!errors.consent}
                aria-describedby={errors.consent ? "hero-consent-error" : undefined}
                className="sr-only"
              />
              <div
                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                  formData.consent
                    ? "bg-[#F2CE1B] border-[#F2CE1B]"
                    : errors.consent
                    ? "border-red-400/80 bg-red-500/10"
                    : "border-white/40 bg-white/10 group-hover:border-[#F2CE1B]/60"
                }`}
                aria-hidden="true"
              >
                {formData.consent && (
                  <svg className="w-3 h-3 text-[#1C418C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
            </div>
            <span className="text-xs text-white/70 leading-relaxed">
              Dengan mendaftar, kamu menyetujui{" "}
              <a
                href={SITE_CONFIG.privacyPolicyUrl}
                className="text-[#DCF4A2] font-semibold underline underline-offset-2 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2CE1B] rounded"
                target="_blank"
                rel="noopener noreferrer"
              >
                Kebijakan Privasi
              </a>{" "}
              kami.
            </span>
          </label>
          {errors.consent && (
            <p id="hero-consent-error" role="alert" className="mt-1.5 text-xs text-red-300 flex items-center gap-1">
              <span aria-hidden="true">⚠️</span>{errors.consent}
            </p>
          )}
        </div>

        {/* Submit */}
        <Button
          type="submit"
          size="md"
          variant="secondary"
          loading={formState === "loading"}
          disabled={formState === "loading"}
          className="w-full font-bold"
        >
          {formState === "loading" ? "Mendaftarkan..." : "Kirim"}
        </Button>

        <p className="mt-3 text-center text-xs text-white/40">
          Data kamu aman bersama kami. Tidak ada spam.
        </p>
      </form>
    </div>
  );
}

// ─── Main HeroSection ─────────────────────────────────────────────────────────
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("fade-in-up");
        });
      },
      { threshold: 0.1 }
    );
    const animatables = sectionRef.current?.querySelectorAll(".animate-on-scroll");
    animatables?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLihatPaket = () => {
    trackHeroCtaClick("hero_lihat_paket");
    document.getElementById("paket")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-labelledby="hero-headline"
    >
      {/* Rotating background images */}
      {HERO_IMAGES.map((src, index) => (
        <div
          key={src}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: currentImage === index ? 1 : 0 }}
          aria-hidden="true"
        >
          <Image
            src={src}
            alt=""
            fill
            className="object-cover object-center"
            priority={index === 0}
            sizes="100vw"
          />
        </div>
      ))}

      {/* Directional gradient overlay — dark left for readability, lighter right to reveal photo */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(28,65,140,0.93) 0%, rgba(10,93,166,0.82) 45%, rgba(28,65,140,0.45) 75%, rgba(28,65,140,0.20) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Decorative shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#F2CE1B]/10 blur-3xl" />
        <div className="absolute top-1/2 -left-32 w-80 h-80 rounded-full bg-[#439FD9]/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-[#DCF4A2]/10 blur-3xl" />
        <svg className="absolute top-20 left-10 opacity-10" width="200" height="200" aria-hidden="true">
          <defs>
            <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="2" fill="#ff2c2c" />
            </pattern>
          </defs>
          <rect width="200" height="200" fill="url(#dots)" />
        </svg>
      </div>

      {/* Main content — 2-column desktop layout */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16 md:pt-28 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* Left: Hero content */}
          <div className="text-center lg:text-left pt-4">
            {/* Badge */}
            <div className="animate-on-scroll opacity-0 mb-6 flex justify-center lg:justify-start">
              <Badge variant="secondary" pulse className="text-sm">
                Segera Hadir di Bintaro
              </Badge>
            </div>

            {/* Headline */}
            <h1
              id="hero-headline"
              className="animate-on-scroll opacity-0 font-heading font-extrabold text-white leading-tight text-3xl sm:text-4xl md:text-5xl xl:text-6xl mb-6"
              style={{ animationDelay: "0.1s" }}
            >
              MAKAN ENAK,{" "}
              <span className="text-[#F2CE1B]">HIDUP SEHAT</span>,
              <br />
              TANPA KHAWATIR.
            </h1>

            {/* Subheadline */}
            <p
              className="animate-on-scroll opacity-0 text-white/85 text-base md:text-lg leading-relaxed mb-10 max-w-lg mx-auto lg:mx-0"
              style={{ animationDelay: "0.2s" }}
            >
              Jaga dan pantau nutrisi, pola makan, dan kesehatanmu lebih mudah
              bersama kami. Didukung aplikasi tracker dan hidangan lezat bercita
              rasa rumahan, kami siap menemani perjalanan hidup sehatmu.
            </p>

            {/* Lihat Paket CTA */}
            <div
              className="animate-on-scroll opacity-0 flex justify-center lg:justify-start"
              style={{ animationDelay: "0.3s" }}
            >
              <Button
                size="lg"
                variant="outline"
                onClick={handleLihatPaket}
                className="border-white text-white hover:bg-white hover:text-[#1C418C] font-bold"
              >
                Lihat Paket
              </Button>
            </div>

            {/* Image indicator dots */}
            <div className="mt-10 flex justify-center lg:justify-start gap-2" aria-hidden="true">
              {HERO_IMAGES.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentImage === index ? "bg-[#F2CE1B] w-6" : "bg-white/40 w-2"
                  }`}
                  aria-label={`Slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right: Pre-launch form as glass card */}
          <div className="animate-on-scroll opacity-0 w-full" style={{ animationDelay: "0.2s" }}>
            <PrelaunchGlassForm />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
        aria-hidden="true"
      >
        <span className="text-xs font-medium">Scroll untuk tahu lebih</span>
        <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
