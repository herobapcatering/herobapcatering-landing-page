"use client";

import React, { useState } from "react";
import { SectionWrapper, Container, SectionHeader } from "@/components/ui/SectionWrapper";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  position: "top-left" | "bottom-left" | "top-right" | "bottom-right";
  isHovered: boolean;
  onHover: (hovered: boolean) => void;
  iconLabel: string;
}

function FeatureCard({
  title,
  description,
  icon,
  isHovered,
  onHover,
  iconLabel,
}: FeatureCardProps) {
  return (
    <div
      className={`bg-white rounded-2xl p-5 shadow-md border transition-all duration-300 cursor-default ${
        isHovered
          ? "border-[#F2CE1B] shadow-xl -translate-y-1"
          : "border-gray-100 hover:border-[#1C418C]/20"
      }`}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onFocus={() => onHover(true)}
      onBlur={() => onHover(false)}
      tabIndex={0}
      role="article"
      aria-label={`${title}: ${description}`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
            isHovered ? "bg-[#F2CE1B]/20" : "bg-[#1C418C]/10"
          }`}
          aria-hidden="true"
        >
          {icon}
        </div>
        <div>
          <h3 className="font-heading font-bold text-sm md:text-base text-[#1A1A2E] mb-1">
            {title}
          </h3>
          <p className="text-[#4A4A6A] text-xs md:text-sm leading-relaxed">
            {description}
          </p>
        </div>
      </div>
      <span className="sr-only">{iconLabel}</span>
    </div>
  );
}

// SVG icons for feature cards
const BinocularIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#1C418C]" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
    <circle cx="6" cy="14" r="4" />
    <circle cx="18" cy="14" r="4" />
    <path d="M2 14V10a2 2 0 012-2h1M22 14V10a2 2 0 00-2-2h-1M10 14h4M6 10V6M18 10V6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const BellIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#1C418C]" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
);

const WaveIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#1C418C]" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
    <path d="M2 8c1.5 0 2.5 1 4 1" strokeLinecap="round" />
    <path d="M1 11c2 0 3 1.5 5 1.5" strokeLinecap="round" opacity="0.6" />
  </svg>
);

const SpoonIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#1C418C]" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a4 4 0 014 4c0 2-1 3.5-2.5 4.5L15 22H9l1.5-11.5C9 9.5 8 8 8 6a4 4 0 014-4z" />
  </svg>
);

export function SuperpowersSection() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const cards = [
    {
      id: "pemantau",
      title: "Pahlawan Pemantau",
      description: "Pantau dan perbaharui kesehatan dan kebutuhanmu.",
      icon: <BinocularIcon />,
      position: "top-left" as const,
      connectorTarget: { cx: 290, cy: 140 },
      cardAnchor: { cx: 380, cy: 100 },
      iconLabel: "Ikon teropong",
    },
    {
      id: "pengingat",
      title: "Pahlawan Pengingat",
      description: "Fitur lonceng untuk mengingatkan kebutuhanmu.",
      icon: <BellIcon />,
      position: "bottom-left" as const,
      connectorTarget: { cx: 260, cy: 320 },
      cardAnchor: { cx: 380, cy: 360 },
      iconLabel: "Ikon lonceng",
    },
    {
      id: "pengertian",
      title: "Pahlawan Pengertian",
      description: "Memahami setiap kondisi kesehatan kamu.",
      icon: <WaveIcon />,
      position: "top-right" as const,
      connectorTarget: { cx: 510, cy: 140 },
      cardAnchor: { cx: 420, cy: 100 },
      iconLabel: "Ikon gelombang suara",
    },
    {
      id: "rasa",
      title: "Pahlawan Rasa",
      description: "Di tengah pantangan, tetap ada rasa yang menggugah selera.",
      icon: <SpoonIcon />,
      position: "bottom-right" as const,
      connectorTarget: { cx: 530, cy: 320 },
      cardAnchor: { cx: 420, cy: 360 },
      iconLabel: "Ikon sendok",
    },
  ];

  // SVG connector paths from card anchor to mascot body points
  const connectorPaths = [
    // top-left → eye/binocular area of mascot (center ~400,230)
    {
      id: "pemantau",
      d: "M 380 120 C 380 180 390 200 400 230",
    },
    // bottom-left → bell hand area
    {
      id: "pengingat",
      d: "M 380 340 C 380 300 390 280 400 260",
    },
    // top-right → ear area
    {
      id: "pengertian",
      d: "M 420 120 C 420 180 410 200 400 230",
    },
    // bottom-right → spoon hand area
    {
      id: "rasa",
      d: "M 420 340 C 420 300 410 280 400 260",
    },
  ];

  return (
    <SectionWrapper bg="white" className="py-16 md:py-24">
      <Container>
        <SectionHeader
          badge="Kekuatan Super"
          title="Kekuatan Super HEROBAP"
          subtitle="Empat pilar yang menjadikan HEROBAP teman setiamu dalam perjalanan hidup sehat."
        />

        {/* Desktop: 3-column layout with SVG connectors */}
        <div className="hidden lg:grid lg:grid-cols-3 lg:gap-8 lg:items-center">
          {/* Left cards */}
          <div className="flex flex-col gap-8">
            <FeatureCard
              {...cards[0]}
              isHovered={hoveredCard === cards[0].id}
              onHover={(h) => setHoveredCard(h ? cards[0].id : null)}
            />
            <FeatureCard
              {...cards[1]}
              isHovered={hoveredCard === cards[1].id}
              onHover={(h) => setHoveredCard(h ? cards[1].id : null)}
            />
          </div>

          {/* Center: Mascot + SVG connectors */}
          <div className="relative flex items-center justify-center">
            <svg
              className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
              viewBox="0 0 800 460"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              {connectorPaths.map((path) => {
                const isActive = hoveredCard === path.id;
                return (
                  <g key={path.id}>
                    <path
                      d={path.d}
                      fill="none"
                      stroke={isActive ? "#F2CE1B" : "#1C418C"}
                      strokeWidth={isActive ? 2.5 : 1.5}
                      strokeDasharray="6 4"
                      strokeLinecap="round"
                      opacity={isActive ? 1 : 0.35}
                      className={isActive ? "connector-animated" : ""}
                      style={{ transition: "stroke 0.3s, stroke-width 0.3s, opacity 0.3s" }}
                    />
                    {/* Dot at end */}
                    <circle
                      cx={path.d.match(/(\d+) (\d+)$/)?.[1] || 400}
                      cy={path.d.match(/(\d+) (\d+)$/)?.[2] || 230}
                      r={isActive ? 5 : 3}
                      fill={isActive ? "#F2CE1B" : "#1C418C"}
                      opacity={isActive ? 1 : 0.5}
                      style={{ transition: "r 0.3s, fill 0.3s, opacity 0.3s" }}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Mascot placeholder */}
            <div className="relative z-10 flex flex-col items-center">
              <div
                className="w-56 h-72 rounded-3xl bg-gradient-to-b from-[#EEF4FB] to-[#DCF4A2]/30 border-2 border-dashed border-[#1C418C]/20 flex flex-col items-center justify-center shadow-lg"
                aria-label="Placeholder maskot Pahlawan Catering HEROBAP"
                role="img"
              >
                {/* Mascot illustration placeholder */}
                <div className="text-7xl mb-3" aria-hidden="true">🦸</div>
                <p className="text-xs text-[#1C418C]/60 font-medium text-center px-4 leading-relaxed">
                  Maskot<br />Pahlawan Catering<br />
                  <span className="text-[10px] opacity-60">(400×500px)</span>
                </p>
              </div>

              {/* Brand indicator */}
              <div className="mt-4 px-4 py-2 bg-[#1C418C] rounded-full">
                <span className="text-[#F2CE1B] font-heading font-bold text-sm">HEROBAP</span>
              </div>
            </div>
          </div>

          {/* Right cards */}
          <div className="flex flex-col gap-8">
            <FeatureCard
              {...cards[2]}
              isHovered={hoveredCard === cards[2].id}
              onHover={(h) => setHoveredCard(h ? cards[2].id : null)}
            />
            <FeatureCard
              {...cards[3]}
              isHovered={hoveredCard === cards[3].id}
              onHover={(h) => setHoveredCard(h ? cards[3].id : null)}
            />
          </div>
        </div>

        {/* Mobile: Mascot on top, cards below in grid */}
        <div className="lg:hidden">
          {/* Mobile mascot */}
          <div className="flex flex-col items-center mb-8">
            <div
              className="w-48 h-60 rounded-3xl bg-gradient-to-b from-[#EEF4FB] to-[#DCF4A2]/30 border-2 border-dashed border-[#1C418C]/20 flex flex-col items-center justify-center shadow-lg mb-4"
              aria-label="Placeholder maskot Pahlawan Catering HEROBAP"
              role="img"
            >
              <div className="text-6xl mb-2" aria-hidden="true">🦸</div>
              <p className="text-xs text-[#1C418C]/60 font-medium text-center px-3 leading-relaxed">
                Maskot Pahlawan Catering
              </p>
            </div>
          </div>

          {/* Mobile cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((card) => (
              <div
                key={card.id}
                className="bg-white rounded-2xl p-5 shadow-md border border-gray-100"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#1C418C]/10 flex items-center justify-center flex-shrink-0">
                    {card.icon}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm text-[#1A1A2E] mb-1">
                      {card.title}
                    </h3>
                    <p className="text-[#4A4A6A] text-xs leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
