import React from "react";
import Image from "next/image";
import { SectionWrapper, Container, SectionHeader } from "@/components/ui/SectionWrapper";

const COVERAGE_ITEMS = [
  {
    icon: "📍",
    title: "Wilayah Layanan",
    description: "Bintaro dan sekitarnya dalam radius ±10 km dari area layanan utama.",
    planned: true,
  },
  {
    icon: "📅",
    title: "Jadwal Operasional",
    description: "Senin hingga Jumat (hari kerja). Akhir pekan tersedia sebagai add-on khusus pelanggan aktif.",
    planned: false,
  },
  {
    icon: "🕐",
    title: "Estimasi Pengiriman Lunch",
    description: "Dikirim sebelum pukul 13.00 WIB untuk pesanan lunch.",
    planned: true,
  },
  {
    icon: "🕔",
    title: "Estimasi Pengiriman Dinner",
    description: "Dikirim sebelum pukul 18.00 WIB untuk pesanan dinner.",
    planned: true,
  },
];

export function CoverageSection() {
  return (
    <SectionWrapper bg="light-blue" className="py-16 md:py-20">
      <Container>
        <SectionHeader
          badge="Cakupan Layanan"
          title="Area & Jadwal Layanan"
          subtitle="Rencana cakupan pengiriman HEROBAP untuk wilayah Bintaro dan sekitarnya."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto mb-10">
          {COVERAGE_ITEMS.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl flex-shrink-0" aria-hidden="true">
                  {item.icon}
                </span>
                <div>
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="font-heading font-semibold text-sm text-[#1A1A2E]">
                      {item.title}
                    </h3>
                    {item.planned && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-[#F2CE1B]/20 text-[#8B7000] border border-[#F2CE1B]/30 font-medium">
                        Estimasi
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#4A4A6A] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bintaro map image */}
        <div className="max-w-2xl mx-auto">
          <div
            className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 aspect-video relative"
            aria-label="Peta rencana area layanan HEROBAP di Bintaro"
          >
            <Image
              src="/img/coverage/bintaro.jpg"
              alt="Peta wilayah Bintaro — rencana area layanan HEROBAP"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 672px"
            />
            {/* Overlay label */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1C418C]/80 to-transparent px-6 py-4">
              <p className="font-heading font-semibold text-white text-sm">
                Bintaro & Sekitarnya — Radius rencana ±10 km
              </p>
            </div>
          </div>
        </div>

        {/* Important disclaimers */}
        <div className="mt-8 max-w-2xl mx-auto">
          <div className="bg-white/70 rounded-2xl p-5 border border-[#1C418C]/10">
            <p className="text-xs text-[#7A7A9A] text-center leading-relaxed">
              ⚠️ Jadwal dan area pengiriman di atas adalah <strong>estimasi rencana layanan</strong>, bukan SLA yang dikonfirmasi. Detail final termasuk cakupan pengiriman, kebijakan ongkos kirim, dan jadwal cutoff akan dikomunikasikan saat launch resmi.
            </p>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
