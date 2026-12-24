"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const NAV_LINKS = [
  { label: "Tentang Kami", href: "tentang-kami" },
  { label: "Cara Kerja",   href: "cara-kerja"   },
  { label: "Pilihan Paket",        href: "paket"         },
  { label: "FAQ",          href: "faq"           },
];

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 88;
  window.scrollTo({ top, behavior: "smooth" });
}

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    scrollToId(href);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-[#FAFAFA] border-b border-gray-200 shadow-sm"
      role="banner"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link
            href="/"
            onClick={(e) => { e.preventDefault(); scrollToId("hero"); }}
            className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5DA6] rounded-lg flex-shrink-0"
            aria-label="HEROBAP — Beranda"
          >
            <Image
              src="/img/redesign/logo-navbar.webp"
              alt="HEROBAP"
              width={62}
              height={56}
              className="h-14 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi utama">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="font-medium text-sm cursor-pointer text-[#343B43] hover:text-[#0A5DA6] hover:bg-[#F8F4EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5DA6] rounded px-3 py-2 transition-colors"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick("daftar")}
              className="ml-3 px-5 py-2.5 rounded-full bg-[#F2CE1B] text-[#343B43] font-semibold text-sm cursor-pointer hover:bg-[#e0be0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2CE1B] focus-visible:ring-offset-2 transition-colors"
            >
              Daftar Pre-Launch
            </button>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-[#343B43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5DA6]"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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
          className="md:hidden bg-[#FAFAFA] border-t border-gray-200 shadow-lg"
          role="navigation"
          aria-label="Navigasi mobile"
        >
          <div className="px-4 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-left px-4 py-3 rounded-xl font-medium text-[#343B43] hover:text-[#0A5DA6] hover:bg-[#F8F4EF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5DA6]"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick("daftar")}
              className="mt-2 w-full px-5 py-3 rounded-full bg-[#F2CE1B] text-[#343B43] font-semibold text-sm cursor-pointer hover:bg-[#e0be0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2CE1B] transition-colors"
            >
              Daftar Pre-Launch
            </button>
          </div>
        </div>
      )}
    </header>
  );
}