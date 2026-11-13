import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kebijakan Privasi — HEROBAP",
  description: "Kebijakan privasi dan perlindungan data pengguna layanan HEROBAP.",
  robots: { index: false },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#FAFAFA] py-16 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#1C418C] font-medium text-sm mb-6 hover:text-[#0A5DA6] transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Kembali ke Beranda
          </Link>
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-[#1A1A2E] mb-2">
            Kebijakan Privasi
          </h1>
          <p className="text-[#4A4A6A]">
            Terakhir diperbarui: 12 November 2026 · Versi 1.0
          </p>
        </div>

        {/* Notice */}
        <div className="bg-[#F2CE1B]/10 border border-[#F2CE1B]/30 rounded-2xl p-5 mb-8">
          <p className="text-sm text-[#8B7000] leading-relaxed">
            <strong>Catatan:</strong> Dokumen ini adalah draft kebijakan privasi untuk fase pre-launch HEROBAP. Kebijakan lengkap akan diterbitkan sebelum layanan resmi diluncurkan dan sebelum form pendaftaran diaktifkan secara publik.
          </p>
        </div>

        <div className="prose prose-blue max-w-none space-y-8 text-[#4A4A6A]">

          <section>
            <h2 className="font-heading font-bold text-xl text-[#1A1A2E] mb-3">1. Siapa Kami</h2>
            <p className="leading-relaxed">
              HEROBAP adalah layanan catering sehat yang berbasis di wilayah Bintaro, Indonesia. Kami berkomitmen untuk melindungi privasi dan data pribadi kamu sesuai dengan Undang-Undang Perlindungan Data Pribadi (UU PDP) Republik Indonesia.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-xl text-[#1A1A2E] mb-3">2. Data yang Kami Kumpulkan</h2>
            <p className="leading-relaxed mb-3">Melalui form pre-launch, kami mengumpulkan:</p>
            <ul className="space-y-2 pl-5 list-disc">
              <li><strong>Nama lengkap</strong> — untuk identifikasi dan komunikasi</li>
              <li><strong>Username Instagram</strong> — untuk follow-up pre-launch dan notifikasi launch</li>
              <li><strong>Waktu pendaftaran</strong> — untuk rekam audit</li>
              <li><strong>Metadata kampanye</strong> (UTM source, medium, campaign) — tanpa PII, hanya untuk pengukuran efektivitas marketing</li>
            </ul>
            <p className="mt-3 text-sm text-[#7A7A9A]">
              Kami TIDAK mengumpulkan: data kesehatan, diagnosis, tekanan darah, kadar gula darah, informasi medis, nomor telepon, atau alamat email dalam form pre-launch ini.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-xl text-[#1A1A2E] mb-3">3. Bagaimana Kami Menggunakan Data</h2>
            <ul className="space-y-2 pl-5 list-disc">
              <li>Mengirimkan notifikasi saat HEROBAP resmi diluncurkan di Bintaro</li>
              <li>Memberikan informasi tentang promo eksklusif pre-launch</li>
              <li>Menganalisis minat dan permintaan awal layanan</li>
              <li>Mematuhi kewajiban hukum</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading font-bold text-xl text-[#1A1A2E] mb-3">4. Dasar Hukum Pemrosesan</h2>
            <p className="leading-relaxed">
              Pemrosesan data kamu dilakukan berdasarkan persetujuan eksplisit (consent) yang kamu berikan saat mengisi form pre-launch. Kamu dapat menarik persetujuan kapan saja.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-xl text-[#1A1A2E] mb-3">5. Berbagi Data dengan Pihak Ketiga</h2>
            <p className="leading-relaxed">
              Kami tidak menjual, menyewakan, atau berbagi data pribadimu dengan pihak ketiga untuk tujuan komersial. Data hanya dibagikan kepada penyedia layanan teknis yang membantu operasional kami (seperti hosting dan database) dengan kontrak kerahasiaan yang sesuai.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-xl text-[#1A1A2E] mb-3">6. Retensi Data</h2>
            <p className="leading-relaxed">
              Data pre-launch kamu akan disimpan selama fase pre-launch dan hingga maksimal 12 bulan setelah launch, atau hingga kamu meminta penghapusan lebih awal. Data akan dihapus secara aman setelah periode retensi berakhir.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-xl text-[#1A1A2E] mb-3">7. Hak-Hakmu</h2>
            <p className="leading-relaxed mb-3">Kamu memiliki hak untuk:</p>
            <ul className="space-y-2 pl-5 list-disc">
              <li>Mengakses data pribadi yang kami simpan</li>
              <li>Memperbarui atau mengoreksi data yang tidak akurat</li>
              <li>Meminta penghapusan data kamu</li>
              <li>Menarik persetujuan kapan saja</li>
              <li>Mengajukan keberatan atas pemrosesan data</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading font-bold text-xl text-[#1A1A2E] mb-3">8. Keamanan Data</h2>
            <p className="leading-relaxed">
              Kami menerapkan langkah-langkah keamanan teknis dan organisasi yang sesuai untuk melindungi data pribadi kamu, termasuk enkripsi data saat transmisi (HTTPS), akses terbatas, dan audit log. Namun, tidak ada sistem yang 100% aman — kami berkomitmen untuk segera memberitahu kamu jika terjadi pelanggaran data yang signifikan.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-xl text-[#1A1A2E] mb-3">9. Hubungi Kami</h2>
            <p className="leading-relaxed">
              Untuk pertanyaan, permintaan akses data, atau penghapusan data, hubungi kami melalui Instagram{" "}
              <a
                href="https://www.instagram.com/herobap.id"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1C418C] font-semibold underline"
              >
                @herobap.id
              </a>.
            </p>
          </section>
        </div>

        <div className="mt-10 pt-8 border-t border-gray-200 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#1C418C] text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-[#0A5DA6] transition-colors"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </main>
  );
}
