"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

const NAV_LINKS = [
  { label: "Beranda", href: "#hero" },
  { label: "Manfaat", href: "#manfaat" },
  { label: "Pilihan Paket", href: "#paket" },
  { label: "FAQ", href: "#faq" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-transparent"
      }`}
      role="banner"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C418C] rounded-lg"
            aria-label="HEROBAP — Beranda"
          >
            <div className="flex items-center gap-2">
              <div
                className="w-9 h-9 rounded-xl bg-[#1C418C] flex items-center justify-center shadow-sm"
                aria-hidden="true"
              >
                <span className="text-[#F2CE1B] font-bold text-lg leading-none font-heading">
                  H
                </span>
              </div>
              <span
                className={`font-heading font-bold text-xl tracking-tight transition-colors ${
                  scrolled ? "text-[#1C418C]" : "text-white"
                }`}
              >
                HEROBAP
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-6"
            aria-label="Navigasi utama"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`font-medium text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C418C] rounded px-1 py-0.5 ${
                  scrolled
                    ? "text-[#4A4A6A] hover:text-[#1C418C]"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {link.label}
              </button>
            ))}
            <Button
              size="sm"
              onClick={() => handleNavClick("#daftar")}
              className="ml-2"
            >
              Daftar
            </Button>
          </nav>

          {/* Mobile menu button */}
          <button
            className={`md:hidden p-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C418C] ${
              scrolled ? "text-[#1C418C]" : "text-white"
            }`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-white border-t border-gray-100 shadow-lg"
          role="navigation"
          aria-label="Navigasi mobile"
        >
          <div className="px-4 py-4 flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-left px-4 py-3 rounded-xl font-medium text-[#4A4A6A] hover:text-[#1C418C] hover:bg-[#1C418C]/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C418C]"
              >
                {link.label}
              </button>
            ))}
            <Button
              size="md"
              onClick={() => handleNavClick("#daftar")}
              className="mt-2 w-full"
            >
              Daftar Sekarang
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
