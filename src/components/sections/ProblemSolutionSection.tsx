import React from "react";
import Image from "next/image";

export function ProblemSolutionSection() {
  return (
    <div id="tentang-kami">

      {/* ── Block 1: Problem — image left, text right ── */}
      <section className="bg-[#F8F4EF] py-10 md:py-14" aria-labelledby="problem-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* Image */}
            <div className="order-1">
              <div className="relative w-full overflow-hidden rounded-2xl">
                <Image
                  src="/img/redesign/problem.webp"
                  alt="Keluarga HEROBAP menerima hidangan sehat — solusi makan sehat untuk keluarga"
                  width={1119}
                  height={1406}
                  className="w-full h-auto object-cover"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                />
              </div>
            </div>

            {/* Text */}
            <div className="order-2 text-center lg:text-left">
              <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#0A5DA6]/10 text-[#0A5DA6]">
                Kami Bersamamu
              </span>
              <h2
                id="problem-heading"
                className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-[#0A5DA6] leading-tight mb-5"
              >
                Menyiapkan Makanan Sehat Untuk Keluarga Tidak Selalu Mudah
              </h2>
              <p className="text-[#343B43] text-base leading-relaxed mb-4">
                Setiap anggota keluarga memiliki kebutuhan nutrisi yang berbeda. Menemukan menu yang sesuai sekaligus menyiapkan makanan enak bisa menyita waktu, terutama di tengah kesibukan sehari-hari.
              </p>
              <p className="text-[#4A4A6A] text-base leading-relaxed">
                HEROBAP hadir untuk meringankan beban itu — dengan hidangan rumahan yang lezat, bernutrisi, dan disesuaikan dengan kondisi kesehatan keluargamu.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Block 2: Solution — text left, image right ── */}
      <section className="bg-[#F8F4EF] py-10 md:py-14" aria-labelledby="solution-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* Text — order-1 on all screens; image follows on mobile */}
            <div className="order-2 lg:order-1 text-center lg:text-left">
              <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#0A5DA6]/10 text-[#0A5DA6]">
                Hadir Bersama HEROBAP
              </span>
              <h2
                id="solution-heading"
                className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-[#343B43] leading-tight mb-5"
              >
                Makanan Sehat Lebih Praktis.
              </h2>
              <p className="text-[#343B43] text-base leading-relaxed mb-4">
                HEROBAP menghadirkan makanan sehat bercita rasa keluarga dengan pilihan menu yang beragam. Disertakan menu yang bisa disusuaikan sesuai kebutuhan nutrisi keluarga, dilengkapi konsultasi gizi gratis dan aplikasi pemantau pola makan sehat.
              </p>
            </div>

            {/* Image */}
            <div className="order-1 lg:order-2">
              <div className="relative w-full overflow-hidden rounded-2xl">
                <Image
                  src="/img/redesign/solution.webp"
                  alt="Menu katering sehat HEROBAP — bento tray stainless dengan nasi merah, protein dan sayuran"
                  width={1672}
                  height={940}
                  className="w-full h-auto object-cover"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}