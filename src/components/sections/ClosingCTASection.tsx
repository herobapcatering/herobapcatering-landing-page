"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { SectionWrapper, Container } from "@/components/ui/SectionWrapper";
import { trackHeroCtaClick } from "@/lib/analytics";

export function ClosingCTASection() {
  const handleDaftar = () => {
    trackHeroCtaClick("closing_cta");
    document.getElementById("daftar")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <SectionWrapper bg="blue" className="py-20 md:py-28 overflow-hidden">
      <div className="relative">
        {/* Decorative background elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[#F2CE1B]/10 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-[#439FD9]/20 blur-3xl" />
        </div>

        <Container narrow>
          <div className="relative z-10 text-center">
            {/* Tagline */}
            <p className="text-[#F2CE1B] font-semibold text-sm uppercase tracking-widest mb-4">
              Your Everyday Food Hero
            </p>

            <h2 className="font-heading font-extrabold text-white text-3xl sm:text-4xl md:text-5xl leading-tight mb-6">
              Siap Memulai Perjalanan{" "}
              <span className="text-[#F2CE1B]">Hidup Sehat</span> Bersama Kami?
            </h2>

            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-10 max-w-xl mx-auto">
              Daftarkan dirimu sekarang dan jadilah yang pertama merasakan pengalaman catering sehat bercita rasa rumahan dari HEROBAP.
            </p>

            <div className="flex justify-center">
              <Button
                size="lg"
                variant="secondary"
                onClick={handleDaftar}
                className="w-full sm:w-auto font-bold text-base px-10"
              >
                🚀 Daftar &amp; Dapatkan Promo
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </SectionWrapper>
  );
}
