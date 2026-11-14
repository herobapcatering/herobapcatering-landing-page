"use client";

import React, { useState } from "react";
import { SectionWrapper, Container, SectionHeader } from "@/components/ui/SectionWrapper";
import { FAQ_ITEMS } from "@/lib/config";
import { trackFaqOpen } from "@/lib/analytics";

function AccordionItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: (typeof FAQ_ITEMS)[number];
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentId = `faq-content-${faq.id}`;
  const headingId = `faq-heading-${faq.id}`;

  return (
    <div className="border border-gray-100 rounded-2xl overflow-hidden bg-white shadow-sm">
      <h3 id={headingId}>
        <button
          type="button"
          className={`w-full flex items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-[#1A1A2E] hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C418C] focus-visible:ring-inset transition-colors ${
            isOpen ? "bg-[#EEF4FB]" : "bg-white"
          }`}
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={contentId}
          id={headingId}
        >
          <span className="text-sm md:text-base font-heading">{faq.question}</span>
          <span
            className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
              isOpen
                ? "bg-[#1C418C] text-white rotate-180"
                : "bg-gray-100 text-[#4A4A6A]"
            }`}
            aria-hidden="true"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </span>
        </button>
      </h3>

      <div
        id={contentId}
        role="region"
        aria-labelledby={headingId}
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="px-6 py-5 border-t border-gray-100 bg-white">
          <p className="text-sm md:text-base text-[#4A4A6A] leading-relaxed">
            {faq.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export function FAQSection() {
  const [openItem, setOpenItem] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    const willOpen = openItem !== id;
    setOpenItem(willOpen ? id : null);
    if (willOpen) {
      trackFaqOpen(id);
    }
  };

  return (
    <SectionWrapper id="faq" bg="warm" className="py-16 md:py-24">
      <Container narrow>
        <SectionHeader
          badge="FAQ"
          title="Pertanyaan yang Sering Diajukan"
          subtitle="Temukan jawaban atas pertanyaan umum seputar HEROBAP."
        />

        <div
          className="space-y-3"
          role="list"
          aria-label="Daftar pertanyaan yang sering diajukan"
        >
          {FAQ_ITEMS.map((faq) => (
            <div key={faq.id} role="listitem">
              <AccordionItem
                faq={faq}
                isOpen={openItem === faq.id}
                onToggle={() => handleToggle(faq.id)}
              />
            </div>
          ))}
        </div>

        {/* Health disclaimer — prominent */}
        <div
          className="mt-10 bg-white rounded-2xl border-l-4 border-[#1C418C] p-6 shadow-sm"
          role="note"
          aria-label="Penting: Disclaimer Kesehatan"
        >
          <div className="flex items-start gap-3">
            <span className="text-2xl flex-shrink-0" aria-hidden="true">⚕️</span>
            <div>
              <p className="font-heading font-bold text-[#1C418C] text-sm mb-1">
                Penting
              </p>
              <p className="text-sm text-[#4A4A6A] leading-relaxed">
                <strong>
                  HEROBAP merupakan layanan pendukung pola makan dan bukan
                  pengganti diagnosis, pengobatan, atau arahan dokter.
                </strong>{" "}
                Selalu konsultasikan kondisi kesehatanmu dengan tenaga medis
                profesional sebelum mengubah pola makan, terutama jika kamu
                memiliki kondisi medis tertentu.
              </p>
            </div>
          </div>
        </div>

        {/* Still have questions */}
        <div className="mt-8 text-center">
          <p className="text-[#4A4A6A] text-sm mb-4">
            Masih ada pertanyaan lain?
          </p>
          <a
            href="https://www.instagram.com/herobap.id"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#1C418C] font-semibold text-sm hover:text-[#0A5DA6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C418C] rounded"
          >
            Hubungi kami di{" "}
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
            @herobap.id
          </a>
        </div>
      </Container>
    </SectionWrapper>
  );
}
