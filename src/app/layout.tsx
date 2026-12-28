import type { Metadata } from "next";
import { Poppins, DM_Sans } from "next/font/google";
import Script from "next/script";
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
  other: {
    "facebook-domain-verification": "xodact3r0sa0kp80jdx6kvxxfyz7gw",
  },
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
  metadataBase: new URL("https://herobap.my.id"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "HEROBAP | Catering Sehat di Bintaro untuk Pola Makan Terencana",
    description:
      "Kenali HEROBAP, catering sehat bercita rasa rumahan dengan pilihan paket mingguan dan bulanan. Segera hadir di Bintaro. Daftar pre-launch sekarang.",
    url: "https://herobap.my.id",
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
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TC4VQJD9"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TC4VQJD9');`}
        </Script>
        {children}
        <MetaPixel />
      </body>
    </html>
  );
}
