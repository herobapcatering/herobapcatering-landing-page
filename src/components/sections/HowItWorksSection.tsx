import React from "react";
import { SectionWrapper, Container, SectionHeader } from "@/components/ui/SectionWrapper";
import { HOW_IT_WORKS } from "@/lib/config";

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

        {/* Notice banner */}
        <div className="mb-10 max-w-2xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-3 border border-white/20 flex items-center gap-3 text-center justify-center">
            <span className="text-lg" aria-hidden="true">📋</span>
            <p className="text-white/80 text-sm">
              Rencana pengalaman layanan setelah launch — beberapa fitur masih dalam pengembangan.
            </p>
          </div>
        </div>

        {/* Desktop: Horizontal stepper */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Connecting line */}
            <div
              className="absolute top-10 left-0 right-0 h-0.5 bg-white/20"
              aria-hidden="true"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            </div>

            <div className="grid grid-cols-4 gap-6 relative z-10">
              {HOW_IT_WORKS.map((step, index) => (
                <DesktopStep key={step.step} step={step} isLast={index === HOW_IT_WORKS.length - 1} />
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: Vertical stepper */}
        <div className="md:hidden">
          <div className="relative">
            {/* Vertical line */}
            <div
              className="absolute left-6 top-0 bottom-0 w-0.5 bg-white/20"
              aria-hidden="true"
            />
            <div className="space-y-6">
              {HOW_IT_WORKS.map((step) => (
                <MobileStep key={step.step} step={step} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}

type StepData = (typeof HOW_IT_WORKS)[number];

function DesktopStep({ step }: { step: StepData; isLast: boolean }) {
  return (
    <div className="flex flex-col items-center text-center">
      {/* Step circle */}
      <div
        className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-lg border-2 ${
          step.isLive
            ? "bg-[#F2CE1B] border-[#F2CE1B] text-[#1C418C]"
            : "bg-white/10 border-white/30 text-white"
        }`}
      >
        <div className="flex flex-col items-center">
          <span className="text-2xl" role="img" aria-label={step.title}>
            {step.icon}
          </span>
        </div>
      </div>

      {/* Step number */}
      <div
        className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold mb-3 ${
          step.isLive ? "bg-[#F2CE1B] text-[#1C418C]" : "bg-white/20 text-white"
        }`}
        aria-hidden="true"
      >
        {step.step}
      </div>

      <h3 className="font-heading font-bold text-white text-base mb-2">
        {step.title}
      </h3>
      <p className="text-white/70 text-sm leading-relaxed mb-3">
        {step.description}
      </p>

      {!step.isLive && "plannedLabel" in step && (
        <span className="inline-block text-xs px-3 py-1 rounded-full bg-white/10 text-[#F2CE1B] border border-[#F2CE1B]/30 font-medium">
          {step.plannedLabel}
        </span>
      )}
    </div>
  );
}

function MobileStep({ step }: { step: StepData }) {
  return (
    <div className="flex gap-5 relative">
      {/* Circle on the line */}
      <div className="flex-shrink-0 relative z-10">
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center shadow-md border-2 ${
            step.isLive
              ? "bg-[#F2CE1B] border-[#F2CE1B] text-[#1C418C]"
              : "bg-white/10 border-white/30 text-white"
          }`}
        >
          <span className="text-xl" role="img" aria-label={step.title}>
            {step.icon}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="pb-6 pt-1">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <h3 className="font-heading font-bold text-white text-base">
            {step.title}
          </h3>
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-bold ${
              step.isLive
                ? "bg-[#F2CE1B] text-[#1C418C]"
                : "bg-white/20 text-white/70"
            }`}
          >
            {step.step}
          </span>
        </div>
        <p className="text-white/70 text-sm leading-relaxed mb-2">
          {step.description}
        </p>
        {!step.isLive && "plannedLabel" in step && (
          <span className="inline-block text-xs px-3 py-1 rounded-full bg-white/10 text-[#F2CE1B] border border-[#F2CE1B]/30 font-medium">
            {step.plannedLabel}
          </span>
        )}
      </div>
    </div>
  );
}
