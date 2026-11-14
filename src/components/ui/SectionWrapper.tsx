import React from "react";

interface SectionWrapperProps {
  id?: string;
  className?: string;
  bg?: "white" | "warm" | "blue" | "light-blue";
  children: React.ReactNode;
  as?: "section" | "div";
}

const bgStyles = {
  white: "bg-[#FAFAFA]",
  warm: "bg-[#F8F4EF]",
  blue: "bg-[#1C418C]",
  "light-blue": "bg-[#EEF4FB]",
};

export function SectionWrapper({
  id,
  className = "",
  bg = "white",
  children,
  as: Tag = "section",
}: SectionWrapperProps) {
  return (
    <Tag
      id={id}
      className={`${bgStyles[bg]} ${className}`}
    >
      {children}
    </Tag>
  );
}

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  narrow?: boolean;
}

export function Container({ children, className = "", narrow = false }: ContainerProps) {
  return (
    <div
      className={`mx-auto px-4 sm:px-6 lg:px-8 ${narrow ? "max-w-3xl" : "max-w-6xl"} ${className}`}
    >
      {children}
    </div>
  );
}

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export function SectionHeader({
  badge,
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={`mb-10 md:mb-14 ${centered ? "text-center" : ""}`}>
      {badge && (
        <span
          className={`inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest ${
            light
              ? "bg-white/20 text-white"
              : "bg-[#1C418C]/10 text-[#1C418C]"
          }`}
        >
          {badge}
        </span>
      )}
      <h2
        className={`font-heading text-2xl sm:text-3xl md:text-4xl font-bold leading-tight ${
          light ? "text-white" : "text-[#1A1A2E]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base md:text-lg max-w-xl ${centered ? "mx-auto" : ""} ${
            light ? "text-white/80" : "text-[#4A4A6A]"
          }`}
          style={{ textWrap: "balance" } as React.CSSProperties}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
