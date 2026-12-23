"use client";

import React from "react";
import { trackHeroCtaClick } from "@/lib/analytics";

export function ClosingCTASection() {
  const handleDaftar = () => {
    trackHeroCtaClick("closing_cta");
    document.getElementById("daftar")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-[#0A5DA6] py-16 md:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-[#F2CE1B] text-xs font-semibold uppercase tracking-widest mb-4">
          Your Everyday Food Hero
        </p>
        <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-white leading-tight mb-4">
          Setiap Perhatian Kecil, Berarti Besar.
        </h2>
        <p className="text-white/75 text-base md:text-lg leading-relaxed mb-10 max-w-xl mx-auto">
          Mulai langkah pertama bersama HEROBAP.
        </p>
        <button
          onClick={handleDaftar}
          className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-[#F2CE1B] text-[#343B43] font-semibold text-base cursor-pointer hover:bg-[#e0be0f] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2CE1B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A5DA6] transition-all"
        >
          Daftar Pre-Launch
        </button>
      </div>
    </section>
  );
}