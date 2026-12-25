import type { Metadata } from "next";
import { Poppins, DM_Sans } from "next/font/google";
import "./globals.css";
import { MetaPixel } from "@/components/MetaPixel";

const poppins = Poppins({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

const dmSans = DM_Sans({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  icons: {
    icon: [{ url: "/favicon.png", sizes: "16x16", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/img/logo/favicon.png",
  },
  title: "HEROBAP | Catering Sehat di Bintaro untuk Pola Makan Terencana",
  description:
    "Kenali HEROBAP, catering sehat bercita rasa rumahan dengan pilihan paket mingguan dan bulanan. Segera hadir di Bintaro. Daftar pre-launch sekarang.",
  keywords: [
    "catering sehat Bintaro",
    "catering rendah gula",
    "catering rendah garam",
    "catering diabetes",
    "catering hipertensi",
    "makanan sehat Bintaro",
    "catering rumahan",
  ],
  metadataBase: new URL("https://herobap.id"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "HEROBAP | Catering Sehat di Bintaro untuk Pola Makan Terencana",
    description:
      "Kenali HEROBAP, catering sehat bercita rasa rumahan dengan pilihan paket mingguan dan bulanan. Segera hadir di Bintaro. Daftar pre-launch sekarang.",
    url: "https://herobap.id",
    siteName: "HEROBAP",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "HEROBAP — Catering Sehat Bintaro",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HEROBAP | Catering Sehat di Bintaro",
    description:
      "Catering sehat bercita rasa rumahan. Segera hadir di Bintaro.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${poppins.variable} ${dmSans.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        {children}
        <MetaPixel />
      </body>
    </html>
  );
}
