import React from "react";
import { SectionWrapper, Container, SectionHeader } from "@/components/ui/SectionWrapper";
import { BENEFITS } from "@/lib/config";

export function BenefitsSection() {
  const firstRow = BENEFITS.slice(0, 3);
  const secondRow = BENEFITS.slice(3);

  return (
    <SectionWrapper id="manfaat" bg="warm" className="py-16 md:py-24">
      <Container>
        <SectionHeader
          badge="Manfaat"
          title="Kenapa Pilih HEROBAP?"
          subtitle="Lebih dari sekadar catering — kami hadir sebagai teman perjalanan hidup sehat."
        />

        {/* Row 1: 3 cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {firstRow.map((benefit) => (
            <BenefitCard key={benefit.id} benefit={benefit} />
          ))}
        </div>

        {/* Row 2: 2 cards, horizontally centred */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          {secondRow.map((benefit) => (
            <div key={benefit.id} className="w-full sm:w-[calc(33.333%-12px)]">
              <BenefitCard benefit={benefit} />
            </div>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}

interface BenefitCardProps {
  benefit: (typeof BENEFITS)[number];
}

function BenefitCard({ benefit }: BenefitCardProps) {
  const lines = benefit.description.split("\n\n");

  return (
    <div
      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 card-hover group h-full"
      role="article"
    >
      <div
        className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1C418C]/10 to-[#439FD9]/10 flex items-center justify-center mb-4 group-hover:from-[#F2CE1B]/20 group-hover:to-[#F2CE1B]/10 transition-all"
        aria-hidden="true"
      >
        <span className="text-3xl" role="img" aria-label={benefit.title}>
          {benefit.icon}
        </span>
      </div>

      <h3 className="font-heading font-bold text-base text-[#1A1A2E] mb-2">
        {benefit.title}
      </h3>

      {lines.map((line, i) => (
        <p
          key={i}
          className={`text-[#4A4A6A] leading-relaxed ${i === 0 ? "text-sm" : "text-xs mt-2 text-[#7A7A9A]"}`}
        >
          {line}
        </p>
      ))}
    </div>
  );
}
