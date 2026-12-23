"use client";

import React from "react";
import Image from "next/image";
import { trackHeroCtaClick } from "@/lib/analytics";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 88;
  window.scrollTo({ top, behavior: "smooth" });
}

export function HeroSection() {
  const handleDaftar = () => {
    trackHeroCtaClick("hero_daftar_prelaunch");
    scrollToId("daftar");
  };

  return (
    <section
      id="hero"
      className="bg-[#0A5DA6] pt-20 overflow-hidden"
      aria-labelledby="hero-headline"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-end min-h-[calc(100vh-80px)]">

          {/* ── Left column: copy ── */}
          <div className="py-12 lg:py-16 xl:py-20 text-center lg:text-left order-2 lg:order-1 self-center">

            {/* Location label */}
            <div className="inline-flex items-center gap-2 mb-5 justify-center lg:justify-start">
              <span className="inline-block w-2 h-2 rounded-full bg-[#F2CE1B] flex-shrink-0" aria-hidden="true" />
              <span className="text-[#F2CE1B] font-medium text-sm tracking-wide">
                Segera Hadir di Bintaro
              </span>
            </div>

            {/* Headline */}
            <h1
              id="hero-headline"
              className="font-heading font-extrabold leading-[1.1] text-4xl sm:text-5xl lg:text-5xl xl:text-[3.5rem] mb-6"
            >
              <span className="text-[#FAFAFA] block">MAKAN ENAK,</span>
              <span className="text-[#FAFAFA] block">HIDUP SEHAT,</span>
              <span className="text-[#F2CE1B] block">TANPA KHAWATIR.</span>
            </h1>

            {/* Supporting copy */}
            <p className="text-white/80 text-base lg:text-lg leading-relaxed mb-2 max-w-md mx-auto lg:mx-0">
              Solusi katering sehat keluarga dengan hidangan rumahan rendah gula
              dan garam.
            </p>
            <p className="text-white/70 text-base lg:text-lg leading-relaxed mb-10 max-w-md mx-auto lg:mx-0">
              Nikmati kemudahan pemesanan dan pemantauan kesehatan dalam satu
              aplikasi.
            </p>

            {/* Primary CTA */}
            <div className="flex justify-center lg:justify-start">
              <button
                onClick={handleDaftar}
                className="px-8 py-4 rounded-full bg-[#F2CE1B] text-[#343B43] font-semibold text-base cursor-pointer hover:bg-[#e0be0f] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2CE1B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A5DA6] transition-all"
              >
                Daftar Pre-Launch
              </button>
            </div>

            {/* Tagline */}
            <p className="mt-8 text-white/50 text-sm italic text-center lg:text-left">
              Your Everyday Food Hero
            </p>
          </div>

          {/* ── Right column: food photography ── */}
          <div className="order-1 lg:order-2 flex items-end justify-center lg:justify-end">
            {/*
              Hero image: 1254x1254 square.
              Mobile: constrained width, sits above the text.
              Desktop: fills the right column, aligns to bottom of section.
            */}
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-none">
              <Image
                src="/img/redesign/hero.webp"
                alt="Hidangan sehat HEROBAP — bento tray stainless steel berisi nasi merah, protein, dan sayuran segar di atas meja kayu"
                width={1254}
                height={1254}
                className="w-full h-auto object-cover object-top rounded-t-2xl lg:rounded-tl-2xl lg:rounded-tr-none"
                priority
                sizes="(max-width: 1023px) 90vw, 50vw"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}