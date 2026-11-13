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
    description: "Coba sekali, rasakan bedanya.",
    meals: 1,
    duration: "1 meal",
    price: 50000,
    priceFormatted: "Rp50.000",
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
    id: "monthly-single",
    name: "Bulanan",
    label: "Bulanan Lunch atau Dinner",
    description: "20 hari kerja, satu porsi per hari.",
    meals: 20,
    duration: "20 hari kerja",
    price: 1450000,
    priceFormatted: "Rp1.450.000",
    highlight: true,
    badge: "Paling Hemat",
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
    id: "monthly-double",
    name: "Bulanan Combo",
    label: "Bulanan Lunch & Dinner",
    description: "20 hari kerja, dua porsi per hari.",
    meals: 40,
    duration: "20 hari kerja",
    price: 2840000,
    priceFormatted: "Rp2.840.000",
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
    id: "faq-1",
    question: "Apa itu HEROBAP?",
    answer:
      "HEROBAP adalah layanan catering sehat bercita rasa rumahan yang dirancang untuk membantu penderita hipertensi, diabetes, dan siapa pun yang ingin menjalani pola makan lebih terencana. Kami menghadirkan hidangan lezat dengan pemilihan bahan yang cermat, disiapkan dengan penuh kepedulian.",
  },
  {
    id: "faq-2",
    question: "Siapa yang cocok menggunakan HEROBAP?",
    answer:
      "HEROBAP cocok untuk siapa saja yang ingin menjalani pola makan lebih terencana — mulai dari penderita hipertensi dan diabetes, caregiver yang merawat anggota keluarga, hingga individu yang ingin menjaga gaya hidup sehat tanpa repot memasak setiap hari.",
  },
  {
    id: "faq-3",
    question: "Di mana area pengiriman HEROBAP?",
    answer:
      "Layanan HEROBAP direncanakan mencakup wilayah Bintaro dan sekitarnya dalam radius ±10 km. Detail cakupan pengiriman akan dikonfirmasi saat launch. Daftarkan dirimu sekarang agar mendapat notifikasi pertama.",
  },
  {
    id: "faq-4",
    question: "Bagaimana cara berlangganan HEROBAP?",
    answer:
      "Daftarkan dirimu melalui form pre-launch di halaman ini. Setelah layanan resmi diluncurkan, kamu akan mendapat informasi selengkapnya mengenai proses berlangganan, pemilihan paket, dan jadwal pengiriman.",
  },
  {
    id: "faq-5",
    question: "Apa saja pilihan paketnya?",
    answer:
      "HEROBAP menawarkan beberapa paket: Trial 1x Meal untuk pertama kali mencoba, Mingguan (5 hari kerja) atau Bulanan (20 hari kerja) untuk Lunch atau Dinner, Paket Combo Lunch & Dinner, dan add-on Akhir Pekan. Semua harga tersedia di halaman ini.",
  },
  {
    id: "faq-6",
    question: "Apakah ada konsultasi gizi?",
    answer:
      "Kami berencana menghadirkan layanan konsultasi sebagai bagian dari pengalaman berlangganan HEROBAP. Detail dan ketersediaan konsultasi akan dikomunikasikan lebih lanjut setelah launch. Ikuti Instagram kami untuk update terbaru.",
  },
  {
    id: "faq-7",
    question: "Apakah kandungan nutrisi dijamin?",
    answer:
      "Kami menyiapkan menu dengan mempertimbangkan kandungan gizi yang sesuai. Informasi nutrisi terperinci akan tersedia setelah dilakukan validasi oleh tenaga ahli gizi dan dikonfirmasi melalui data resep aktual sebelum launch.",
  },
  {
    id: "faq-8",
    question: "Apakah HEROBAP menggantikan konsultasi dokter?",
    answer:
      "Tidak. HEROBAP adalah layanan pendukung pola makan dan bukan pengganti diagnosis, pengobatan, atau arahan dokter. Selalu konsultasikan kondisi kesehatanmu dengan tenaga medis profesional.",
  },
] as const;

export const BENEFITS = [
  {
    id: "nikmat",
    icon: "🍽️",
    title: "Tetap Nikmat",
    description:
      "Di tengah pilihan menu yang lebih terencana, cita rasa rumahan tetap menjadi prioritas kami.",
  },
  {
    id: "terencana",
    icon: "📅",
    title: "Lebih Terencana",
    description:
      "Menu dirancang secara terstruktur untuk mendukung kebiasaan makan yang lebih konsisten.",
  },
  {
    id: "hemat-waktu",
    icon: "⏱️",
    title: "Hemat Waktu",
    description:
      "Tidak perlu repot memasak setiap hari. Fokus pada aktivitasmu, kami siapkan hidangannya.",
  },
  {
    id: "terpantau",
    icon: "📊",
    title: "Lebih Terpantau",
    description:
      "Fitur pemantauan nutrisi dan catatan kesehatan direncanakan hadir melalui aplikasi HEROBAP.",
  },
  {
    id: "konsisten",
    icon: "🎯",
    title: "Lebih Konsisten",
    description:
      "Paket berlangganan membantu kamu menjaga rutinitas makan sehat tanpa perlu pengambilan keputusan harian.",
  },
  {
    id: "ramah-lingkungan",
    icon: "🌱",
    title: "Lebih Ramah Lingkungan",
    description:
      "Kami berencana menghadirkan opsi kemasan ramah lingkungan. Detail program GoGreen akan dikonfirmasi saat launch.",
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: "Daftar",
    description: "Isi form pre-launch dan jadilah yang pertama mengetahui saat HEROBAP hadir di Bintaro.",
    icon: "📝",
    isLive: true,
  },
  {
    step: 2,
    title: "Konsultasi",
    description: "Ceritakan kebutuhan dan preferensimu. Tim kami akan membantu menentukan pilihan yang tepat.",
    icon: "💬",
    isLive: false,
    plannedLabel: "Direncanakan setelah launch",
  },
  {
    step: 3,
    title: "Pilih Pahlawanmu",
    description: "Pilih paket yang paling sesuai dengan jadwal dan kebutuhanmu — mingguan atau bulanan.",
    icon: "🦸",
    isLive: false,
    plannedLabel: "Direncanakan setelah launch",
  },
  {
    step: 4,
    title: "Nikmati & Pantau Progresmu",
    description: "Terima hidangan lezat setiap hari dan pantau perjalanan sehatmu melalui aplikasi HEROBAP.",
    icon: "🌟",
    isLive: false,
    plannedLabel: "Rencana pengalaman layanan setelah launch",
  },
] as const;
