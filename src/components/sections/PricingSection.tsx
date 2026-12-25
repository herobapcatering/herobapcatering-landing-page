"use client";

import React, { useEffect, useRef } from "react";
import { trackPricingView, trackPricingCtaClick } from "@/lib/analytics";

function scrollToDaftar() {
  document.getElementById("daftar")?.scrollIntoView({ behavior: "smooth" });
}

/* ── Pricing data ─────────────────────────────────────────────────────────── */
interface PkgDef {
  id: string;
  highlight: boolean;
  badge: string | null;
  name: string;
  subtitle: string;
  originalPrice: string | null;
  promoPrice: string;
  saving: string | null;
  priceNote: string | null;
  features: string[];
}

const PACKAGES: PkgDef[] = [
  {
    id: "trial",
    highlight: false,
    badge: null,
    name: "Trial",
    subtitle: "Kenali cita rasa HEROBAP.",
    originalPrice: null,
    promoPrice: "Rp49.999",
    saving: null,
    priceNote: null,
    features: [
      "1 porsi untuk satu kali makan",
      "Pilih makan siang atau malam",
      "Gratis biaya pengiriman",
    ],
  },
  {
    id: "bulanan-combo",
    highlight: true,
    badge: "Rekomendasi",
    name: "Bulanan Combo",
    subtitle: "Makan siang dan malam untuk 20 hari kerja.",
    originalPrice: "Rp3.000.000",
    promoPrice: "Rp2.839.999",
    saving: "Hemat Rp160.001",
    priceNote: "Hanya Rp71.000 per porsi",
    features: [
      "40 porsi / 20 hari kerja",
      "2 porsi per hari",
      "Gratis biaya pengiriman",
    ],
  },
  {
    id: "bulanan",
    highlight: false,
    badge: null,
    name: "Bulanan",
    subtitle: "Jadwalkan makananmu untuk 20 hari kerja.",
    originalPrice: "Rp1.500.000",
    promoPrice: "Rp1.449.999",
    saving: "Hemat Rp50.001",
    priceNote: "Hanya Rp72.500 per porsi",
    features: [
      "20 porsi / 20 hari kerja",
      "1 porsi per hari, pilih makan siang atau malam",
      "Gratis biaya pengiriman",
    ],
  },
  {
    id: "mingguan-combo",
    highlight: false,
    badge: null,
    name: "Mingguan Combo",
    subtitle: "Makan siang dan malam selama lima hari.",
    originalPrice: "Rp750.000",
    promoPrice: "Rp734.999",
    saving: "Hemat Rp15.001",
    priceNote: "Hanya Rp73.500 per porsi",
    features: [
      "10 porsi / 5 hari kerja",
      "2 porsi per hari",
      "Gratis biaya pengiriman",
    ],
  },
  {
    id: "mingguan",
    highlight: false,
    badge: null,
    name: "Mingguan",
    subtitle: "Satu waktu makan, siap selama lima hari.",
    originalPrice: null,
    promoPrice: "Rp375.000",
    saving: null,
    priceNote: null,
    features: [
      "5 porsi / 5 hari kerja",
      "1 porsi per hari: pilih makan siang atau malam",
      "Gratis biaya pengiriman",
    ],
  },
  {
    id: "weekend",
    highlight: false,
    badge: "ADD-ON",
    name: "Akhir Pekan",
    subtitle: "Akhir pekan tetap praktis dengan HEROBAP!",
    originalPrice: null,
    promoPrice: "Rp65.000",
    saving: null,
    priceNote: "per makan",
    features: [
      "Sabtu dan/atau Minggu",
      "1–4 kali makan",
      "Gratis biaya pengiriman",
    ],
  },
];

/* ── Component ────────────────────────────────────────────────────────────── */
export function PricingSection() {
  const trackedView = useRef(false);

  useEffect(() => {
    const el = document.getElementById("paket");
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !trackedView.current) {
          trackedView.current = true;
          trackPricingView();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleCta = (id: string) => {
    trackPricingCtaClick(id);
    scrollToDaftar();
  };

  return (
    <section id="paket" className="scroll-mt-24 bg-[#FAFAFA] py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#0A5DA6]/10 text-[#0A5DA6]">
            Lihat Paket
          </span>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-[#0A5DA6] leading-tight mb-4">
            Pilihan Paket
          </h2>
          <p
            className="text-[#4A4A6A] text-base md:text-lg max-w-xl mx-auto"
            style={{ textWrap: "balance" } as React.CSSProperties}
          >
            Temukan paket makanan sehat yang sesuai dengan kebutuhan dan rutinitas keluarga.
          </p>
        </div>

        {/* Grid — 3 cols lg, 2 cols sm, 1 col mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {PACKAGES.map((pkg) => (
            <PricingCard key={pkg.id} pkg={pkg} onCta={handleCta} />
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-[#7A7A9A]">
          Harga bersifat provisional. Layanan segera hadir di Bintaro.
        </p>
      </div>
    </section>
  );
}

/* ── Card ─────────────────────────────────────────────────────────────────── */
function CheckIcon({ highlighted }: { highlighted: boolean }) {
  return (
    <svg
      className={`w-4 h-4 flex-shrink-0 ${highlighted ? "text-[#F2CE1B]" : "text-[#96A61F]"}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
    </svg>
  );
}

function PricingCard({ pkg, onCta }: { pkg: PkgDef; onCta: (id: string) => void }) {
  const h = pkg.highlight;

  return (
    <div
      className={`relative rounded-2xl flex flex-col overflow-hidden ${
        h
          ? "bg-[#0A5DA6] border-2 border-[#F2CE1B] shadow-xl"
          : "bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
      }`}
      role="article"
      aria-label={`Paket ${pkg.name}`}
    >
      {/* Badge */}
      {pkg.badge && (
        <div className="absolute top-0 right-0">
          <div
            className={`px-3 py-1 rounded-bl-xl text-xs font-bold ${
              h
                ? "bg-[#F2CE1B] text-[#343B43]"
                : pkg.id === "weekend"
                ? "bg-[#96A61F] text-white"
                : "bg-[#0A5DA6] text-white"
            }`}
          >
            {pkg.badge}
          </div>
        </div>
      )}

      <div className="p-5 md:p-6 flex flex-col flex-1">
        {/* Name */}
        <h3 className={`font-heading font-bold text-lg mb-1 ${h ? "text-white" : "text-[#343B43]"}`}>
          {pkg.name}
        </h3>

        {/* Subtitle */}
        <p className={`text-xs leading-snug mb-4 ${h ? "text-white/70" : "text-[#4A4A6A]"}`}>
          {pkg.subtitle}
        </p>

        {/* Original price (strikethrough) */}
        {pkg.originalPrice && (
          <p className={`text-sm line-through mb-0.5 ${h ? "text-white/50" : "text-[#9A9A9A]"}`}>
            {pkg.originalPrice}
          </p>
        )}

        {/* Promo price */}
        <div className="flex items-baseline gap-2 mb-0.5 flex-wrap">
          <span
            className={`font-heading font-extrabold text-2xl md:text-3xl ${
              h ? "text-[#F2CE1B]" : "text-[#0A5DA6]"
            }`}
          >
            {pkg.promoPrice}
          </span>
          {pkg.priceNote && (
            <span className={`text-xs ${h ? "text-white/60" : "text-[#7A7A9A]"}`}>
              {pkg.priceNote}
            </span>
          )}
        </div>

        {/* Saving */}
        {pkg.saving && (
          <p className={`text-xs font-medium mb-4 ${h ? "text-[#F2CE1B]" : "text-[#96A61F]"}`}>
            {pkg.saving}
          </p>
        )}
        {!pkg.saving && <div className="mb-4" />}

        {/* Features */}
        <ul className="space-y-2 mb-6 flex-1">
          {pkg.features.map((f) => (
            <li key={f} className={`flex items-center gap-2 text-sm ${h ? "text-white/85" : "text-[#4A4A6A]"}`}>
              <CheckIcon highlighted={h} />
              {f}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={() => onCta(pkg.id)}
          aria-label={`Daftar pre-launch untuk paket ${pkg.name}`}
          className={`w-full py-2.5 rounded-full font-semibold text-sm cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
            h
              ? "bg-[#F2CE1B] text-[#343B43] hover:bg-[#e0be0f] focus-visible:ring-[#F2CE1B]"
              : "border-2 border-[#0A5DA6] text-[#0A5DA6] hover:bg-[#0A5DA6] hover:text-white focus-visible:ring-[#0A5DA6]"
          }`}
        >
          Daftar Pre-Launch
        </button>
      </div>
    </div>
  );
}