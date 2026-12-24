import React from "react";
import Image from "next/image";

function UspBadge({ number, label }: { number: string; label: string }) {
  return (
    <div className="inline-flex items-center gap-2 mb-3">
      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold bg-[#96A61F]/15 text-[#96A61F] flex-shrink-0">
        {number}
      </span>
      <span className="text-xs font-semibold uppercase tracking-widest text-[#96A61F]">
        {label}
      </span>
    </div>
  );
}

export function CaraKerjaSection() {
  return (
    <div id="cara-kerja" className="bg-[#0A5DA6]">

      {/* Header */}
      <div className="py-10 md:py-12 text-center px-4">
        <p className="text-[#F2CE1B] text-xs font-semibold uppercase tracking-widest mb-3">
          Your Everyday Food Hero
        </p>
        <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white leading-tight mb-3">
          Perhatian di Setiap Langkah.
        </h2>
        <p className="text-white/70 text-base max-w-xl mx-auto">
          Kenali bagaimana HEROBAP menemanimu di perjalanan nutrisi sehari-hari.
        </p>
      </div>

      {/* Cards container */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pb-12 md:pb-16 flex flex-col gap-5">

        {/* Card 01 — full-width, cream bg, image right */}
        <article
          className="bg-[#F8F4EF] rounded-2xl overflow-hidden"
          aria-labelledby="usp-pengertian-heading"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 items-center">
            <div className="p-7 md:p-10 text-left">
              <UspBadge number="01" label="Pahlawan Pengertian" />
              <h3
                id="usp-pengertian-heading"
                className="font-heading font-bold text-xl sm:text-2xl text-[#343B43] leading-tight mb-3"
              >
                Kenali Kebutuhan Gizi Keluarga.
              </h3>
              <p className="text-[#4A4A6A] text-sm leading-relaxed">
                Konsultasi menu bersama ahli gizi kami untuk membantu menentukan menu sesuai kebutuhan nutrisi keluarga.
              </p>
            </div>
            <div className="relative w-full aspect-[4/3] md:aspect-auto md:h-full min-h-[220px]">
              <Image
                src="/img/redesign/usp-pengertian.webp"
                alt="Ahli gizi HEROBAP melakukan konsultasi nutrisi personal dengan pelanggan"
                fill
                className="object-cover"
                sizes="(max-width: 767px) 100vw, 50vw"
              />
            </div>
          </div>
        </article>

        {/* Cards 02 + 03 — half-width side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Card 02 — yellow, heading above image */}
          <article
            className="bg-[#F2CE1B] rounded-2xl overflow-hidden flex flex-col"
            aria-labelledby="usp-rasa-heading"
          >
            <div className="p-6 pb-3">
              <UspBadge number="02" label="Pahlawan Rasa" />
              <h3
                id="usp-rasa-heading"
                className="font-heading font-bold text-lg text-[#343B43] leading-tight mb-1"
              >
                Nikmati Menu Personal Bercita Rasa Rumahan.
              </h3>
            </div>
            <div className="relative w-full aspect-[16/9] flex-1">
              <Image
                src="/img/redesign/usp-rasa.webp"
                alt="Menu katering HEROBAP — hidangan rendah gula dan garam bercita rasa rumahan"
                fill
                className="object-cover"
                sizes="(max-width: 767px) 100vw, 50vw"
              />
            </div>
            <div className="p-6 pt-3">
              <p className="text-[#343B43]/80 text-sm leading-relaxed">
                Hidangan sehat rendah gula dan garam, disesuaikan dengan kebutuhan nutrisi keluarga kamu.
              </p>
            </div>
          </article>

          {/* Card 03 — off-white, heading above image */}
          <article
            className="bg-[#FAFAFA] rounded-2xl overflow-hidden border border-gray-100 flex flex-col"
            aria-labelledby="usp-pengingat-heading"
          >
            <div className="p-6 pb-3">
              <UspBadge number="03" label="Pahlawan Pengingat" />
              <h3
                id="usp-pengingat-heading"
                className="font-heading font-bold text-lg text-[#343B43] leading-tight mb-1"
              >
                Jaga Rutinitas Harian.
              </h3>
            </div>
            <div className="relative w-full aspect-[16/9] flex-1">
              <Image
                src="/img/redesign/usp-pengingat.webp"
                alt="Fitur pengingat aplikasi HEROBAP — notifikasi jadwal minum obat dan waktu makan"
                fill
                className="object-cover object-top"
                sizes="(max-width: 767px) 100vw, 50vw"
              />
            </div>
            <div className="p-6 pt-3">
              <p className="text-[#4A4A6A] text-sm leading-relaxed">
                Pengingat jadwal makan dan minum obat melalui aplikasi HEROBAP — supaya kamu tidak pernah lupa menjaga kesehatan.
              </p>
            </div>
          </article>
        </div>

        {/* Card 04 — full-width, light blue, image left text right */}
        <article
          className="bg-[#E7EFF8] rounded-2xl overflow-hidden"
          aria-labelledby="usp-pemantau-heading"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 items-center">
            <div className="relative w-full aspect-[4/3] md:aspect-auto md:h-full min-h-[220px] order-1">
              <Image
                src="/img/redesign/usp-pemantau.webp"
                alt="Aplikasi HEROBAP — tampilan pemantauan nutrisi, riwayat kesehatan dan konsultasi gizi"
                fill
                className="object-cover"
                sizes="(max-width: 767px) 100vw, 50vw"
              />
            </div>
            <div className="p-7 md:p-10 order-2 text-left">
              <UspBadge number="04" label="Pahlawan Pemantau" />
              <h3
                id="usp-pemantau-heading"
                className="font-heading font-bold text-xl sm:text-2xl text-[#343B43] leading-tight mb-3"
              >
                Pantau Perkembangan Kesehatan Lebih Mudah.
              </h3>
              <p className="text-[#4A4A6A] text-sm leading-relaxed">
                Catat menu, pantau kalori, dan catatan kesehatan keluarga dalam satu aplikasi — konsultasi gizi gratis dari ahli kami.
              </p>
            </div>
          </div>
        </article>

        {/* Card 05 — full-width, light green, text left image right */}
        <article
          className="bg-[#EAF3DC] rounded-2xl overflow-hidden"
          aria-labelledby="usp-eco-heading"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 items-center">
            <div className="p-7 md:p-10 text-left order-1">
              <UspBadge number="05" label="Pahlawan Ramah Lingkungan" />
              <h3
                id="usp-eco-heading"
                className="font-heading font-bold text-xl sm:text-2xl text-[#343B43] leading-tight mb-3"
              >
                Pilih Kemasan, Peduli Lingkungan.
              </h3>
              <p className="text-[#4A4A6A] text-sm leading-relaxed">
                Tersedia pilihan kemasan stainless steel yang dapat digunakan kembali — ramah lingkungan tanpa mengurangi kenyamanan kamu.
              </p>
            </div>
            <div className="relative w-full aspect-[4/3] md:aspect-auto md:h-full min-h-[220px] order-2">
              <Image
                src="/img/redesign/usp-ramah-lingkungan.webp"
                alt="Kemasan stainless steel reusable HEROBAP — pilihan ramah lingkungan"
                fill
                className="object-cover"
                sizes="(max-width: 767px) 100vw, 50vw"
              />
            </div>
          </div>
        </article>

      </div>
    </div>
  );
}