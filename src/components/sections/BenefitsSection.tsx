import React from "react";
import { SectionWrapper, Container, SectionHeader } from "@/components/ui/SectionWrapper";
import { BENEFITS } from "@/lib/config";

export function BenefitsSection() {
  return (
    <SectionWrapper id="manfaat" bg="warm" className="py-16 md:py-24">
      <Container>
        <SectionHeader
          badge="Manfaat"
          title="Kenapa Pilih HEROBAP?"
          subtitle="Lebih dari sekadar catering — kami hadir sebagai teman perjalanan hidup sehatmu."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((benefit, index) => (
            <BenefitCard
              key={benefit.id}
              benefit={benefit}
              index={index}
            />
          ))}
        </div>

        {/* Health disclaimer */}
        <div className="mt-12 max-w-2xl mx-auto">
          <div className="bg-[#EEF4FB] rounded-2xl p-5 border border-[#1C418C]/10 flex items-start gap-3">
            <span className="text-xl flex-shrink-0 mt-0.5" aria-hidden="true">ℹ️</span>
            <p className="text-sm text-[#1C418C]/80 leading-relaxed">
              <strong>Catatan:</strong> HEROBAP merupakan layanan pendukung pola
              makan dan{" "}
              <strong>bukan pengganti diagnosis, pengobatan, atau arahan dokter.</strong>{" "}
              Selalu konsultasikan kondisi kesehatanmu dengan tenaga medis
              profesional.
            </p>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}

interface BenefitCardProps {
  benefit: (typeof BENEFITS)[number];
  index: number;
}

function BenefitCard({ benefit }: BenefitCardProps) {
  const isPlanned =
    benefit.id === "terpantau" || benefit.id === "ramah-lingkungan";

  return (
    <div
      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 card-hover group"
      role="article"
    >
      {/* Icon */}
      <div
        className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1C418C]/10 to-[#439FD9]/10 flex items-center justify-center mb-4 group-hover:from-[#F2CE1B]/20 group-hover:to-[#F2CE1B]/10 transition-all"
        aria-hidden="true"
      >
        <span className="text-3xl" role="img" aria-label={benefit.title}>
          {benefit.icon}
        </span>
      </div>

      {/* Title with optional planned badge */}
      <div className="flex items-center gap-2 mb-2 flex-wrap">
        <h3 className="font-heading font-bold text-base text-[#1A1A2E]">
          {benefit.title}
        </h3>
        {isPlanned && (
          <span className="text-xs px-2 py-0.5 rounded-full bg-[#F2CE1B]/20 text-[#8B7000] font-medium border border-[#F2CE1B]/30">
            Direncanakan
          </span>
        )}
      </div>

      <p className="text-[#4A4A6A] text-sm leading-relaxed">
        {benefit.description}
      </p>
    </div>
  );
}
