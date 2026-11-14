"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

const NAV_LINKS = [
  { label: "Beranda", href: "#hero" },
  { label: "Manfaat", href: "#manfaat" },
  { label: "Pilihan Paket", href: "#paket" },
  { label: "FAQ", href: "#faq" },
];

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-[#F7F8FA] shadow-sm border-b border-gray-200"
      role="banner"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo — 80×80 */}
          <Link
            href="/"
            className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C418C] rounded-lg"
            aria-label="HEROBAP — Beranda"
          >
            <Image
              src="/img/logo/logo utama1.png"
              alt="HEROBAP"
              width={80}
              height={80}
              className="w-20 h-20 object-contain"
              priority
            />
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
                className="font-medium text-sm cursor-pointer text-[#454763] hover:text-[#1C418C] hover:bg-[#DCF4A2]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C418C] rounded px-2 py-1 transition-colors"
              >
                {link.label}
              </button>
            ))}
            <Button
              size="sm"
              onClick={() => handleNavClick("#daftar")}
              className="ml-2"
            >
              Klaim Promo
            </Button>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-[#454763] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C418C]"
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-[#F7F8FA] border-t border-gray-200 shadow-lg"
          role="navigation"
          aria-label="Navigasi mobile"
        >
          <div className="px-4 py-4 flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-left px-4 py-3 rounded-xl font-medium text-[#454763] hover:text-[#1C418C] hover:bg-[#DCF4A2]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C418C]"
              >
                {link.label}
              </button>
            ))}
            <Button
              size="md"
              onClick={() => handleNavClick("#daftar")}
              className="mt-2 w-full"
            >
              Klaim Promo
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
