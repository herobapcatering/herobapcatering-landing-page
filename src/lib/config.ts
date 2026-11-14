/**
 * HEROBAP Landing Page — Central Content & Pricing Configuration
 * All prices and copy are sourced from HEROBAP Plan(1).xlsx via PRD v1.0
 * Update this file to reflect approved changes; do NOT hardcode elsewhere.
 */

export const SITE_CONFIG = {
  name: "HEROBAP",
  tagline: "Your Everyday Food Hero",
  domain: "herobap.id",
  launchArea: "Bintaro",
  privacyPolicyUrl: "/kebijakan-privasi",
  consentVersion: "1.0",
} as const;

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/herobap.id",
  facebook: "https://www.facebook.com/herobap.id/",
  linkedin: "https://www.linkedin.com/company/herobap/",
  youtube: "https://www.youtube.com/channel/UC-l1i0ge7lNbNpauDYA8v2A",
  tiktok: "https://www.tiktok.com/@herobap.id",
} as const;

/**
 * Pricing data — sourced from approved price sheet.
 * NOTE: Per-meal rates display is withheld for plans where the
 * per-meal calculation conflicts with the total (P0 open item).
 * Prices are provisional until P0 business sign-off.
 */
export const PACKAGES = [
  {
    id: "trial",
    name: "Trial",
    label: "Trial 1x Meal",
    description: "Kenali cita rasa HEROBAP lewat satu porsi pilihanmu.",
    meals: 1,
    duration: "1 meal",
    price: 50000,
    priceFormatted: "Rp50.000",
    highlight: false,
    badge: null,
    note: null,
  },
  {
    id: "monthly-double",
    name: "Bulanan Combo",
    label: "Bulanan Lunch & Dinner",
    description: "20 hari kerja, dua porsi per hari.",
    meals: 40,
    duration: "20 hari kerja",
    price: 2840000,
    priceFormatted: "Rp2.840.000",
    highlight: true,
    badge: "Rekomendasi",
    note: null,
  },
  {
    id: "monthly-single",
    name: "Bulanan",
    label: "Bulanan Lunch atau Dinner",
    description: "20 hari kerja, satu porsi per hari.",
    meals: 20,
    duration: "20 hari kerja",
    price: 1450000,
    priceFormatted: "Rp1.450.000",
    highlight: false,
    badge: null,
    note: null,
  },
  {
    id: "weekly-double",
    name: "Mingguan Combo",
    label: "Mingguan Lunch & Dinner",
    description: "5 hari kerja, dua porsi per hari.",
    meals: 10,
    duration: "5 hari kerja",
    price: 735000,
    priceFormatted: "Rp735.000",
    highlight: false,
    badge: null,
    note: null,
  },
  {
    id: "weekly-single",
    name: "Mingguan",
    label: "Mingguan Lunch atau Dinner",
    description: "5 hari kerja, satu porsi per hari.",
    meals: 5,
    duration: "5 hari kerja",
    price: 375000,
    priceFormatted: "Rp375.000",
    highlight: false,
    badge: null,
    note: null,
  },
  {
    id: "weekend",
    name: "Weekend Add-on",
    label: "Akhir Pekan Add-on",
    description: "Untuk pelanggan aktif. Konfirmasi eligibilitas saat pre-launch.",
    meals: null,
    duration: "Per meal",
    price: 65000,
    priceFormatted: "Rp65.000/meal",
    highlight: false,
    badge: "Add-on",
    note: "Khusus pelanggan aktif",
  },
] as const;

export const FAQ_ITEMS = [
  {
    id: "faq-herobap-audience",
    question: "Apakah HEROBAP hanya untuk penderita yang memiliki tekanan darah tinggi dan gula darah tinggi?",
    answer:
      "Tidak, HEROBAP juga dapat menjadi pilihan bagi individu dan keluarga yang ingin menjalani pola makan lebih sehat dan terencana.",
  },
  {
    id: "faq-menu-nutrisi",
    question: "Apakah menu HEROBAP bisa disesuaikan dengan kebutuhan nutrisi?",
    answer:
      "Ya. HEROBAP menyediakan pilihan menu yang dirancang dengan mempertimbangkan kebutuhan nutrisi pelanggan, khususnya kebutuhan rendah gula dan rendah natrium.",
  },
  {
    id: "faq-ongkir",
    question: "Berapa maksimal jarak bebas ongkir?",
    answer:
      "Jarak maksimal bebas ongkir adalah 10 KM",
  },
  {
    id: "faq-langganan",
    question: "Bagaimana sistem langganan HEROBAP?",
    answer:
      "HEROBAP mempunyai sistem langganan 1 minggu dan 1 bulan pada hari kerja",
  },
  {
    id: "faq-hari-libur",
    question: "Apakah bisa berlanggan untuk Hari Libur (Sabtu/Minggu)?",
    answer:
      "Bisa, ada pilihan tambahan untuk Hari Libur jika ingin menambah hari langganan",
  },
  {
    id: "faq-estimasi-pengantaran",
    question: "Kapan estimasi pengantaran HEROBAP?",
    answer:
      "Estimasi jam pengantaran makanan untuk makan siang atau lunch sebelum jam 13:00 dan makan malam atau dinner sebelum jam 18:00",
  },
  {
    id: "faq-aplikasi",
    question: "Apa fungsi aplikasi HEROBAP?",
    answer:
      "Aplikasi HEROBAP membantu pelanggan melakukan konsultasi gizi, pemesanan makanan, melihat informasi nutrisi, serta mencatat dan memantau tekanan darah dan kadar gula darah",
  },
  {
    id: "faq-8",
    question: "Apakah HEROBAP dapat menggantikan pengobatan dokter?",
    answer:
      "Tidak. HEROBAP merupakan layanan pendukung pola makan sehat dan bukan pengganti pengobatan atau konsultasi medis. Pelanggan tetap perlu mengikuti arahan tenaga kesehatan yang menangani kondisinya.",
  },
] as const;

export const BENEFITS = [
  {
    id: "personalisasi",
    icon: "🍽️",
    title: "Personalisasi",
    description:
      "Nikmati hidangan dengan cita rasa masakan rumah, setiap menu disesuaikan dengan kebutuhan dan kondisi kesehatan kamu.",
  },
  {
    id: "efisien",
    icon: "⏱️",
    title: "Efisien",
    description:
      "Hemat waktu dengan perencanaan menu yang lebih praktis, agar kamu bisa lebih fokus menjalani aktivitas sehari-hari dan menjaga kesehatan.",
  },
  {
    id: "terintegrasi",
    icon: "📊",
    title: "Terintegrasi",
    description:
      "Mulai dari konsultasi, pesan menu sesuai kebutuhanmu dan pantau perkembangan kesehatanmu. Semua bisa kamu lakukan di satu aplikasi.",
  },
  {
    id: "ramah-lingkungan",
    icon: "🌱",
    title: "Lebih Ramah Lingkungan",
    description:
      "Menghadirkan pilihan kemasan berbahan stainless steel yang dapat digunakan kembali.",
  },
  {
    id: "bebas-biaya",
    icon: "🎁",
    title: "Bebas Biaya",
    description:
      "Nikmati layanan bebas ongkos kirim* dan konsultasi dengan ahli gizi.\n\n*maks. radius 10km",
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: "Daftar",
    description: "Isi formulir pre-launch, dan jadilah salah satu yang pertama untuk mendapatkan kabar saat HEROBAP hadir di Bintaro.",
    icon: "📝",
    isLive: true,
  },
  {
    step: 2,
    title: "Konsultasi",
    description: "Ceritakan kebutuhan makan dan seleramu, lalu tim profesional kami akan membantu kamu memilih menu yang sesuai.",
    icon: "💬",
    isLive: false,
  },
  {
    step: 3,
    title: "Pilih Paketmu",
    description: "Pilih paket yang paling sesuai dengan jadwal dan kebutuhanmu — mingguan atau bulanan.",
    icon: "🦸",
    isLive: false,
  },
  {
    step: 4,
    title: "Nikmati & Pantau Progresmu",
    description: "Nikmati hidangan lezat setiap hari dan pantau perkembangan kesehatanmu melalui aplikasi HEROBAP.",
    icon: "🌟",
    isLive: false,
  },
] as const;
