"use client";

import React, { useState } from "react";
import Image from "next/image";
import { trackFaqOpen } from "@/lib/analytics";

const FAQ_ITEMS = [
  {
    id: "faq-herobap-audience",
    question: "Apakah HEROBAP hanya untuk penderita yang memiliki tekanan darah tinggi dan gula darah tinggi?",
    answer: "Tidak, HEROBAP juga dapat menjadi pilihan bagi individu dan keluarga yang ingin menjalani pola makan lebih sehat dan terencana.",
  },
  {
    id: "faq-menu-nutrisi",
    question: "Apakah menu HEROBAP bisa disesuaikan dengan kebutuhan nutrisi?",
    answer: "Ya. HEROBAP menyediakan pilihan menu yang dirancang dengan mempertimbangkan kebutuhan nutrisi pelanggan, khususnya kebutuhan rendah gula dan rendah natrium.",
  },
  {
    id: "faq-ongkir",
    question: "Berapa maksimal jarak bebas ongkir?",
    answer: "Jarak maksimal bebas ongkir adalah 10 KM.",
  },
  {
    id: "faq-langganan",
    question: "Bagaimana sistem langganan HEROBAP?",
    answer: "HEROBAP mempunyai sistem langganan 1 minggu dan 1 bulan pada hari kerja.",
  },
  {
    id: "faq-hari-libur",
    question: "Apakah bisa berlangganan untuk Hari Libur (Sabtu/Minggu)?",
    answer: "Bisa, ada pilihan tambahan untuk Hari Libur jika ingin menambah hari langganan.",
  },
  {
    id: "faq-estimasi-pengantaran",
    question: "Kapan estimasi pengantaran HEROBAP?",
    answer: "Estimasi jam pengantaran makanan untuk makan siang atau lunch sebelum jam 13:00 dan makan malam atau dinner sebelum jam 18:00.",
  },
  {
    id: "faq-aplikasi",
    question: "Apa fungsi aplikasi HEROBAP?",
    answer: "Aplikasi HEROBAP membantu pelanggan melakukan konsultasi gizi, pemesanan makanan, melihat informasi nutrisi, serta mencatat dan memantau tekanan darah dan kadar gula darah.",
  },
  {
    id: "faq-8",
    question: "Apakah HEROBAP dapat menggantikan pengobatan dokter?",
    answer: "Tidak. HEROBAP merupakan layanan pendukung pola makan sehat dan bukan pengganti pengobatan atau konsultasi medis. Pelanggan tetap perlu mengikuti arahan tenaga kesehatan yang menangani kondisinya.",
  },
];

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
    <div className="border border-gray-100 rounded-xl overflow-hidden bg-white shadow-sm">
      <h3 id={headingId}>
        <button
          type="button"
          className={`w-full flex items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5DA6] focus-visible:ring-inset transition-colors ${
            isOpen ? "bg-[#EEF4FB]" : "bg-white hover:bg-gray-50"
          }`}
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={contentId}
        >
          <span className="text-sm font-semibold text-[#343B43] font-heading pr-2">{faq.question}</span>
          <span
            className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all ${
              isOpen ? "bg-[#F2CE1B] text-[#343B43] rotate-180" : "bg-gray-100 text-[#4A4A6A]"
            }`}
            aria-hidden="true"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
            </svg>
          </span>
        </button>
      </h3>
      <div
        id={contentId}
        role="region"
        aria-labelledby={headingId}
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-80" : "max-h-0"}`}
      >
        <div className="px-5 py-4 border-t border-gray-100">
          <p className="text-sm text-[#4A4A6A] leading-relaxed">{faq.answer}</p>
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
    if (willOpen) trackFaqOpen(id);
  };

  return (
    <section id="faq" className="bg-[#F8F4EF] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 lg:gap-16 items-start">

          {/* Left: heading + maskot */}
          <div className="text-center lg:text-left">
            <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#0A5DA6]/10 text-[#0A5DA6]">
              Frequently Asked Questions (FAQ)
            </span>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#343B43] leading-tight mb-6">
              Kenali HEROBAP Lebih Dekat Sebelum Memulai.
            </h2>

            {/* Maskot */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative w-56 h-80 lg:w-64 lg:h-96">
                <Image
                  src="/img/redesign/faq-maskot-pose.webp"
                  alt="Maskot HEROBAP — pahlawan catering sehat"
                  fill
                  className="object-contain object-bottom"
                  sizes="(max-width: 1023px) 224px, 256px"
                />
              </div>
            </div>
          </div>

          {/* Right: accordion */}
          <div>
            <div
              className="space-y-2.5"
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

            {/* Health disclaimer */}
            <div
              className="mt-8 bg-white rounded-xl border-l-4 border-[#0A5DA6] p-5 shadow-sm"
              role="note"
            >
              <p className="text-sm text-[#4A4A6A] leading-relaxed">
                <strong className="text-[#0A5DA6]">Penting:</strong>{" "}
                HEROBAP merupakan layanan pendukung pola makan dan bukan pengganti diagnosis, pengobatan, atau arahan dokter.
              </p>
            </div>

            {/* Contact */}
            <div className="mt-6 text-center lg:text-left">
              <p className="text-[#4A4A6A] text-sm mb-2">Masih ada pertanyaan?</p>
              <a
                href="https://www.instagram.com/herobap.id"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#0A5DA6] font-semibold text-sm hover:text-[#084d8c] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5DA6] rounded"
              >
                Hubungi kami di{" "}
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
                @herobap.id
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}