"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { SectionWrapper, Container, SectionHeader } from "@/components/ui/SectionWrapper";

// ─── Feature card ─────────────────────────────────────────────────────────────
interface FeatureCardProps {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  isHovered: boolean;
  onHover: (hovered: boolean) => void;
  iconLabel: string;
  cardRef: React.RefObject<HTMLDivElement | null>;
}

function FeatureCard({ title, description, icon, isHovered, onHover, iconLabel, cardRef }: FeatureCardProps) {
  return (
    <div
      ref={cardRef}
      className={`bg-white rounded-2xl p-5 shadow-md border transition-all duration-300 cursor-default ${
        isHovered ? "border-[#F2CE1B] shadow-xl -translate-y-1" : "border-gray-100 hover:border-[#1C418C]/20"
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
          <h3 className="font-heading font-bold text-sm md:text-base text-[#1A1A2E] mb-1">{title}</h3>
          <p className="text-[#4A4A6A] text-xs md:text-sm leading-relaxed">{description}</p>
        </div>
      </div>
      <span className="sr-only">{iconLabel}</span>
    </div>
  );
}

// ─── Icons ────────────────────────────────────────────────────────────────────
const BinocularIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#1C418C]" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
    <circle cx="6" cy="14" r="4" /><circle cx="18" cy="14" r="4" />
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

// ─── Connector geometry types ────────────────────────────────────────────────
interface ConnectorPoint { x: number; y: number; }
interface ConnectorLine { start: ConnectorPoint; end: ConnectorPoint; }

// ─── Main section ─────────────────────────────────────────────────────────────
export function SuperpowersSection() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  // Refs for measuring
  const gridRef = useRef<HTMLDivElement>(null);
  const mascotRef = useRef<HTMLDivElement>(null);
  const cardRefs = {
    pemantau: useRef<HTMLDivElement>(null),
    pengingat: useRef<HTMLDivElement>(null),
    pengertian: useRef<HTMLDivElement>(null),
    rasa: useRef<HTMLDivElement>(null),
  };

  const [connectors, setConnectors] = useState<Record<string, ConnectorLine>>({});

  const calculateConnectors = useCallback(() => {
    const grid = gridRef.current;
    const mascot = mascotRef.current;
    if (!grid || !mascot) return;

    const gridRect = grid.getBoundingClientRect();
    const mascotRect = mascot.getBoundingClientRect();

    // Mascot centre and key body-part anchor offsets (as fractions of mascot height)
    const mx = mascotRect.left - gridRect.left + mascotRect.width / 2;
    const my = mascotRect.top - gridRect.top + mascotRect.height / 2;

    // Approximate mascot body-part targets (adjust fractions to taste)
    const targets: Record<string, ConnectorPoint> = {
      // binocular / eye area — upper centre of mascot
      pemantau: { x: mx, y: mascotRect.top - gridRect.top + mascotRect.height * 0.22 },
      // bell — left-centre of mascot (held in right hand, appears on left of image)
      pengingat: { x: mascotRect.left - gridRect.left + mascotRect.width * 0.28, y: my + mascotRect.height * 0.15 },
      // ear / wave — right side of mascot head
      pengertian: { x: mascotRect.left - gridRect.left + mascotRect.width * 0.78, y: mascotRect.top - gridRect.top + mascotRect.height * 0.25 },
      // spoon hand — right-centre of mascot
      rasa: { x: mascotRect.left - gridRect.left + mascotRect.width * 0.72, y: my + mascotRect.height * 0.15 },
    };

    const newConnectors: Record<string, ConnectorLine> = {};

    // For each card compute start point (edge closest to mascot) and end (mascot body part)
    const cardMap = {
      pemantau: { ref: cardRefs.pemantau, edge: "right" as const },
      pengingat: { ref: cardRefs.pengingat, edge: "right" as const },
      pengertian: { ref: cardRefs.pengertian, edge: "left" as const },
      rasa: { ref: cardRefs.rasa, edge: "left" as const },
    };

    for (const [id, { ref, edge }] of Object.entries(cardMap)) {
      const el = ref.current;
      if (!el) continue;
      const r = el.getBoundingClientRect();
      const relTop = r.top - gridRect.top;
      const relLeft = r.left - gridRect.left;
      const cardMidY = relTop + r.height / 2;

      const start: ConnectorPoint =
        edge === "right"
          ? { x: relLeft + r.width, y: cardMidY }
          : { x: relLeft, y: cardMidY };

      newConnectors[id] = { start, end: targets[id] };
    }

    setConnectors(newConnectors);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    // Recalculate after layout settles
    const raf = requestAnimationFrame(() => { calculateConnectors(); });
    window.addEventListener("resize", calculateConnectors);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", calculateConnectors); };
  }, [calculateConnectors]);

  // Helper: cubic bezier path string
  function makePath(line: ConnectorLine): string {
    const { start: s, end: e } = line;
    const dx = e.x - s.x;
    // Control points: pull horizontally toward center
    const cp1x = s.x + dx * 0.5;
    const cp2x = e.x - dx * 0.5;
    return `M ${s.x} ${s.y} C ${cp1x} ${s.y} ${cp2x} ${e.y} ${e.x} ${e.y}`;
  }

  const cards = [
    { id: "pemantau", title: "Pahlawan Pemantau", description: "Pantau dan perbaharui kesehatan dan kebutuhanmu.", icon: <BinocularIcon />, position: "top-left" as const, iconLabel: "Ikon teropong" },
    { id: "pengingat", title: "Pahlawan Pengingat", description: "Fitur lonceng untuk mengingatkan kebutuhanmu.", icon: <BellIcon />, position: "bottom-left" as const, iconLabel: "Ikon lonceng" },
    { id: "pengertian", title: "Pahlawan Pengertian", description: "Memahami setiap kondisi kesehatan kamu.", icon: <WaveIcon />, position: "top-right" as const, iconLabel: "Ikon gelombang suara" },
    { id: "rasa", title: "Pahlawan Rasa", description: "Di tengah pantangan, tetap ada rasa yang menggugah selera.", icon: <SpoonIcon />, position: "bottom-right" as const, iconLabel: "Ikon sendok" },
  ];

  return (
    <SectionWrapper bg="white" className="py-16 md:py-24">
      <Container>
        <SectionHeader
          badge="Karakteristik"
          title="Kekuatan Super HEROBAP"
          subtitle="Empat pilar yang menjadikan HEROBAP teman setia dalam perjalanan hidup sehatmu."
        />

        {/* Desktop: 3-column layout */}
        <div
          ref={gridRef}
          className="hidden lg:grid lg:grid-cols-3 lg:gap-8 lg:items-center relative"
        >
          {/* SVG connector overlay — covers entire grid */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
            style={{ zIndex: 0 }}
            aria-hidden="true"
          >
            {Object.entries(connectors).map(([id, line]) => {
              const isActive = hoveredCard === id;
              const d = makePath(line);
              return (
                <g key={id}>
                  <path
                    d={d}
                    fill="none"
                    stroke={isActive ? "#F2CE1B" : "#1C418C"}
                    strokeWidth={isActive ? 2.5 : 1.5}
                    strokeDasharray="6 4"
                    strokeLinecap="round"
                    opacity={isActive ? 1 : 0.4}
                    className={isActive ? "connector-animated" : ""}
                    style={{ transition: "stroke 0.3s, stroke-width 0.3s, opacity 0.3s" }}
                  />
                  {/* Endpoint dot at mascot body part */}
                  <circle
                    cx={line.end.x}
                    cy={line.end.y}
                    r={isActive ? 5 : 3}
                    fill={isActive ? "#F2CE1B" : "#1C418C"}
                    opacity={isActive ? 1 : 0.5}
                    style={{ transition: "r 0.3s, fill 0.3s, opacity 0.3s" }}
                  />
                </g>
              );
            })}
          </svg>

          {/* Left cards */}
          <div className="flex flex-col gap-8 relative z-10">
            <FeatureCard
              {...cards[0]}
              cardRef={cardRefs.pemantau}
              isHovered={hoveredCard === cards[0].id}
              onHover={(h) => setHoveredCard(h ? cards[0].id : null)}
            />
            <FeatureCard
              {...cards[1]}
              cardRef={cardRefs.pengingat}
              isHovered={hoveredCard === cards[1].id}
              onHover={(h) => setHoveredCard(h ? cards[1].id : null)}
            />
          </div>

          {/* Centre: mascot */}
          <div className="relative z-10 flex items-center justify-center">
            <div ref={mascotRef} className="relative w-56 h-72">
              <Image
                src="/img/logo/kekuatan super HEROBAP.png"
                alt="Maskot Pahlawan Catering HEROBAP"
                fill
                className="object-contain drop-shadow-2xl"
                sizes="224px"
                onLoad={calculateConnectors}
              />
            </div>
          </div>

          {/* Right cards */}
          <div className="flex flex-col gap-8 relative z-10">
            <FeatureCard
              {...cards[2]}
              cardRef={cardRefs.pengertian}
              isHovered={hoveredCard === cards[2].id}
              onHover={(h) => setHoveredCard(h ? cards[2].id : null)}
            />
            <FeatureCard
              {...cards[3]}
              cardRef={cardRefs.rasa}
              isHovered={hoveredCard === cards[3].id}
              onHover={(h) => setHoveredCard(h ? cards[3].id : null)}
            />
          </div>
        </div>

        {/* Mobile: mascot + card grid, no connectors */}
        <div className="lg:hidden">
          <div className="flex flex-col items-center mb-8">
            <div className="relative w-48 h-60">
              <Image
                src="/img/logo/kekuatan super HEROBAP.png"
                alt="Maskot Pahlawan Catering HEROBAP"
                fill
                className="object-contain drop-shadow-xl"
                sizes="192px"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((card) => (
              <div key={card.id} className="bg-white rounded-2xl p-5 shadow-md border border-gray-100">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#1C418C]/10 flex items-center justify-center flex-shrink-0">
                    {card.icon}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm text-[#1A1A2E] mb-1">{card.title}</h3>
                    <p className="text-[#4A4A6A] text-xs leading-relaxed">{card.description}</p>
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
