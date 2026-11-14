import React from "react";
import Image from "next/image";
import { SectionWrapper, Container, SectionHeader } from "@/components/ui/SectionWrapper";
import { HOW_IT_WORKS } from "@/lib/config";

const STEP_IMAGES: Record<number, string> = {
  1: "/img/mockupaplikasi/aplikasi1.png",
  2: "/img/mockupaplikasi/aplikasi2.png",
  3: "/img/mockupaplikasi/aplikasi3.png",
  4: "/img/mockupaplikasi/aplikasi4.png",
};

export function HowItWorksSection() {
  return (
    <SectionWrapper bg="blue" className="py-16 md:py-24">
      <Container>
        <SectionHeader
          badge="Cara Kerja"
          title="Bagaimana HEROBAP Bekerja?"
          subtitle="Empat langkah sederhana menuju pola makan yang lebih sehat dan terencana."
          light
        />

        {/* Desktop & tablet: 4-column grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HOW_IT_WORKS.map((step) => (
            <StepCard key={step.step} step={step} />
          ))}
        </div>

        {/* Mobile: single-column */}
        <div className="sm:hidden space-y-8">
          {HOW_IT_WORKS.map((step) => (
            <StepCard key={step.step} step={step} />
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}

type StepData = (typeof HOW_IT_WORKS)[number];

function StepCard({ step }: { step: StepData }) {
  const imgSrc = STEP_IMAGES[step.step];

  return (
    <div className="flex flex-col items-center text-center">
      {/* Step number badge */}
      <div
        className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold mb-4 ${
          step.isLive ? "bg-[#F2CE1B] text-[#1C418C]" : "bg-white/20 text-white"
        }`}
        aria-label={`Langkah ${step.step}`}
      >
        {step.step}
      </div>

      {/* App mockup image — primary visual */}
      {imgSrc && (
        <div className="relative w-full mb-5" style={{ height: "300px" }}>
          <Image
            src={imgSrc}
            alt={`Tampilan aplikasi langkah ${step.step}: ${step.title}`}
            fill
            className="object-contain"
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw"
          />
        </div>
      )}

      <h3 className="font-heading font-bold text-white text-base mb-2">{step.title}</h3>
      <p className="text-white/70 text-sm leading-relaxed">{step.description}</p>
    </div>
  );
}
