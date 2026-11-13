"use client";

import React, { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { trackHeroCtaClick } from "@/lib/analytics";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    const animatables = sectionRef.current?.querySelectorAll(".animate-on-scroll");
    animatables?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleDaftar = () => {
    trackHeroCtaClick("hero_daftar");
    document.getElementById("daftar")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleLihatPaket = () => {
    trackHeroCtaClick("hero_lihat_paket");
    document.getElementById("paket")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-labelledby="hero-headline"
    >
      {/* Gradient background */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#1C418C] via-[#0A5DA6] to-[#1C418C]"
        aria-hidden="true"
      />

      {/* Decorative shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#F2CE1B]/10 blur-3xl" />
        <div className="absolute top-1/2 -left-32 w-80 h-80 rounded-full bg-[#439FD9]/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-[#DCF4A2]/10 blur-3xl" />
        {/* Pattern dots */}
        <svg className="absolute top-20 left-10 opacity-10" width="200" height="200" aria-hidden="true">
          <defs>
            <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="2" fill="white" />
            </pattern>
          </defs>
          <rect width="200" height="200" fill="url(#dots)" />
        </svg>
        <svg className="absolute bottom-20 right-10 opacity-10" width="200" height="200" aria-hidden="true">
          <defs>
            <pattern id="dots2" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="2" fill="white" />
            </pattern>
          </defs>
          <rect width="200" height="200" fill="url(#dots2)" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16 md:pt-28 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="animate-on-scroll opacity-0 mb-6 flex justify-center lg:justify-start">
              <Badge variant="secondary" pulse className="text-sm">
                🚀 Segera Hadir di Bintaro
              </Badge>
            </div>

            {/* Headline */}
            <h1
              id="hero-headline"
              className="animate-on-scroll opacity-0 font-heading font-extrabold text-white leading-tight text-3xl sm:text-4xl md:text-5xl xl:text-6xl mb-6"
              style={{ animationDelay: "0.1s" }}
            >
              MAKAN ENAK,{" "}
              <span className="text-[#F2CE1B]">HIDUP SEHAT</span>,
              <br />
              TANPA KHAWATIR.
            </h1>

            {/* Subheadline */}
            <p
              className="animate-on-scroll opacity-0 text-white/80 text-base md:text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0"
              style={{ animationDelay: "0.2s" }}
            >
              Jaga dan pantau nutrisi, pola makan, dan kesehatanmu lebih mudah
              bersama kami. Didukung hidangan lezat bercita rasa rumahan, kami
              siap menemani perjalanan hidup sehatmu.{" "}
              <span className="text-[#DCF4A2] text-sm">
                (Aplikasi tracker direncanakan)
              </span>
            </p>

            {/* CTAs */}
            <div
              className="animate-on-scroll opacity-0 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              style={{ animationDelay: "0.3s" }}
            >
              <Button
                size="lg"
                variant="secondary"
                onClick={handleDaftar}
                className="w-full sm:w-auto font-bold"
              >
                Daftar Sekarang
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleLihatPaket}
                className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-[#1C418C]"
              >
                Lihat Paket
              </Button>
            </div>

            {/* Trust signals */}
            <div
              className="animate-on-scroll opacity-0 mt-10 flex flex-wrap gap-6 justify-center lg:justify-start"
              style={{ animationDelay: "0.4s" }}
            >
              {[
                { icon: "🏠", text: "Cita Rasa Rumahan" },
                { icon: "💚", text: "Menu Terencana" },
                { icon: "🚚", text: "Diantar ke Pintu" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-2 text-white/80 text-sm"
                >
                  <span className="text-lg" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual */}
          <div
            className="animate-on-scroll opacity-0 relative flex items-center justify-center"
            style={{ animationDelay: "0.2s" }}
          >
            {/* Main visual card */}
            <div className="relative w-full max-w-md mx-auto">
              {/* Background glow */}
              <div
                className="absolute inset-0 bg-[#F2CE1B]/20 rounded-3xl blur-2xl scale-110"
                aria-hidden="true"
              />

              {/* Food visual placeholder */}
              <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl border border-white/20 overflow-hidden aspect-[4/3] flex items-center justify-center">
                {/* Decorative food illustration */}
                <div className="text-center p-8">
                  <div className="text-8xl mb-4" aria-hidden="true">
                    🍱
                  </div>
                  <p className="text-white/60 text-sm font-medium">
                    Hidangan Sehat Bercita Rasa Rumahan
                  </p>
                  <p className="text-white/40 text-xs mt-1">
                    (Food photography akan hadir)
                  </p>
                </div>
              </div>

              {/* Floating info cards */}
              <div
                className="absolute -top-4 -left-4 bg-white rounded-2xl p-3 shadow-lg flex items-center gap-2"
                aria-hidden="true"
              >
                <span className="text-2xl">🌿</span>
                <div>
                  <p className="text-xs font-semibold text-[#1C418C]">Menu Sehat</p>
                  <p className="text-xs text-gray-500">Terencana setiap hari</p>
                </div>
              </div>

              <div
                className="absolute -bottom-4 -right-4 bg-white rounded-2xl p-3 shadow-lg flex items-center gap-2"
                aria-hidden="true"
              >
                <span className="text-2xl">📦</span>
                <div>
                  <p className="text-xs font-semibold text-[#1C418C]">Delivery</p>
                  <p className="text-xs text-gray-500">Langsung ke rumahmu</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
          aria-hidden="true"
        >
          <span className="text-xs font-medium">Scroll untuk tahu lebih</span>
          <svg
            className="w-5 h-5 animate-bounce"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
