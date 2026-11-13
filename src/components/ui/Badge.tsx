import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "success" | "warning";
  pulse?: boolean;
  className?: string;
}

const variantStyles = {
  primary: "bg-[#1C418C]/10 text-[#1C418C] border border-[#1C418C]/20",
  secondary: "bg-[#F2CE1B]/20 text-[#8B7000] border border-[#F2CE1B]/40",
  success: "bg-[#DCF4A2]/60 text-[#4a5e0a] border border-[#96A61F]/30",
  warning: "bg-orange-50 text-orange-700 border border-orange-200",
};

export function Badge({
  children,
  variant = "primary",
  pulse = false,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${variantStyles[variant]} ${pulse ? "badge-pulse" : ""} ${className}`}
    >
      {pulse && (
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-current opacity-70" />
      )}
      {children}
    </span>
  );
}
