"use client";

import React, { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { SectionWrapper, Container, SectionHeader } from "@/components/ui/SectionWrapper";
import { PACKAGES } from "@/lib/config";
import { trackPricingView, trackPricingCtaClick } from "@/lib/analytics";

export function PricingSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackedView = useRef(false);

  useEffect(() => {
    const el = document.getElementById("paket");
    if (!el) return;
    sectionRef.current = el as HTMLElement;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !trackedView.current) {
          trackedView.current = true;
          trackPricingView();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleCta = (packageId: string) => {
    trackPricingCtaClick(packageId);
    document.getElementById("daftar")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <SectionWrapper id="paket" bg="warm" className="py-16 md:py-24">
      <Container>
        <SectionHeader
          badge="Pilihan Paket"
          title="Paket yang Tepat Untukmu"
          subtitle="Pilih paket yang sesuai dengan kebutuhan dan jadwalmu. Semua diantar langsung ke rumah."
        />

        {/* Pre-launch notice */}
        <div className="mb-10 max-w-xl mx-auto">
          <div className="bg-[#F2CE1B]/10 border border-[#F2CE1B]/30 rounded-2xl p-4 flex items-start gap-3 text-center justify-center">
            <span className="text-xl flex-shrink-0" aria-hidden="true">🚀</span>
            <p className="text-sm text-[#8B7000]">
              <strong>Layanan segera hadir di Bintaro.</strong> Daftar pre-launch sekarang untuk mendapatkan promo eksklusif pendaftar awal.
            </p>
          </div>
        </div>

        {/* Package grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PACKAGES.map((pkg) => (
            <PricingCard key={pkg.id} pkg={pkg} onCta={handleCta} />
          ))}
        </div>

        {/* Business rules note */}
        <div className="mt-10 max-w-2xl mx-auto text-center">
          <p className="text-sm text-[#7A7A9A] leading-relaxed">
            Mingguan = 5 hari kerja (Senin–Jumat). Bulanan = 20 hari kerja.
            Harga bersifat provisional dan dapat berubah setelah konfirmasi resmi.
            Detail eligibilitas add-on akhir pekan akan dikonfirmasi saat launch.
          </p>
        </div>
      </Container>
    </SectionWrapper>
  );
}

type Package = (typeof PACKAGES)[number];

function PricingCard({
  pkg,
  onCta,
}: {
  pkg: Package;
  onCta: (id: string) => void;
}) {
  const isHighlighted = pkg.highlight;

  return (
    <div
      className={`relative rounded-3xl flex flex-col overflow-hidden transition-all duration-300 card-hover ${
        isHighlighted
          ? "bg-[#1C418C] text-white shadow-2xl ring-2 ring-[#F2CE1B] scale-[1.02]"
          : "bg-white text-[#1A1A2E] shadow-md border border-gray-100"
      }`}
      role="article"
      aria-label={`Paket ${pkg.name}`}
    >
      {/* Badge */}
      {pkg.badge && (
        <div className="absolute top-0 right-0">
          <div
            className={`px-4 py-1.5 rounded-bl-2xl text-xs font-bold ${
              pkg.id === "weekend"
                ? "bg-[#96A61F] text-white"
                : "bg-[#F2CE1B] text-[#1C418C]"
            }`}
          >
            {pkg.badge}
          </div>
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        {/* Header */}
        <div className="mb-5">
          <h3
            className={`font-heading font-bold text-xl mb-1 ${
              isHighlighted ? "text-white" : "text-[#1A1A2E]"
            }`}
          >
            {pkg.name}
          </h3>
          <p
            className={`text-sm leading-relaxed ${
              isHighlighted ? "text-white/70" : "text-[#4A4A6A]"
            }`}
          >
            {pkg.description}
          </p>
        </div>

        {/* Price */}
        <div className="mb-5">
          <div
            className={`text-3xl font-heading font-extrabold ${
              isHighlighted ? "text-[#F2CE1B]" : "text-[#1C418C]"
            }`}
          >
            {pkg.priceFormatted}
          </div>
          {pkg.duration && (
            <p
              className={`text-sm mt-1 font-medium ${
                isHighlighted ? "text-white/60" : "text-[#7A7A9A]"
              }`}
            >
              {pkg.meals ? `${pkg.meals} meals` : ""}{" "}
              {pkg.duration !== "Per meal" ? `/ ${pkg.duration}` : ""}
            </p>
          )}
        </div>

        {/* Features */}
        <ul className="mb-6 space-y-2 flex-1" aria-label={`Fitur paket ${pkg.name}`}>
          {getPkgFeatures(pkg.id).map((feature) => (
            <li
              key={feature}
              className={`flex items-center gap-2 text-sm ${
                isHighlighted ? "text-white/80" : "text-[#4A4A6A]"
              }`}
            >
              <svg
                className={`w-4 h-4 flex-shrink-0 ${
                  isHighlighted ? "text-[#F2CE1B]" : "text-[#96A61F]"
                }`}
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
              {feature}
            </li>
          ))}
        </ul>

        {/* Note */}
        {pkg.note && (
          <p
            className={`text-xs mb-4 italic ${
              isHighlighted ? "text-white/50" : "text-[#7A7A9A]"
            }`}
          >
            * {pkg.note}
          </p>
        )}

        {/* CTA */}
        <Button
          variant={isHighlighted ? "secondary" : "outline"}
          size="md"
          onClick={() => onCta(pkg.id)}
          className={`w-full font-semibold ${
            !isHighlighted ? "border-[#1C418C] text-[#1C418C]" : ""
          }`}
          aria-label={`Daftar pre-launch untuk paket ${pkg.name}`}
        >
          Daftar Pre-launch
        </Button>
      </div>
    </div>
  );
}

function getPkgFeatures(id: string): string[] {
  const features: Record<string, string[]> = {
    trial: [
      "1x porsi pilihan menu",
      "Dikirim ke lokasi kamu",
      "Cocok untuk pertama coba",
    ],
    "weekly-single": [
      "5 hari kerja (Senin–Jumat)",
      "Lunch atau Dinner",
      "1 porsi per hari",
      "Pengiriman harian",
    ],
    "monthly-single": [
      "20 hari kerja dalam sebulan",
      "Lunch atau Dinner",
      "1 porsi per hari",
      "Pengiriman harian",
      "Hemat lebih banyak",
    ],
    "weekly-double": [
      "5 hari kerja (Senin–Jumat)",
      "Lunch & Dinner",
      "2 porsi per hari",
      "Pengiriman harian",
    ],
    "monthly-double": [
      "20 hari kerja dalam sebulan",
      "Lunch & Dinner",
      "2 porsi per hari",
      "Pengiriman harian",
      "Hemat paling banyak",
    ],
    weekend: [
      "Khusus pelanggan aktif",
      "Sabtu atau Minggu",
      "Per meal fleksibel",
      "Detail eligibilitas saat launch",
    ],
  };
  return features[id] || [];
}
