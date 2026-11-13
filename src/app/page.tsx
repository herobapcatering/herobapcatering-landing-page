import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { PrelaunchForm } from "@/components/sections/PrelaunchForm";
import { SuperpowersSection } from "@/components/sections/SuperpowersSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { CoverageSection } from "@/components/sections/CoverageSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { ClosingCTASection } from "@/components/sections/ClosingCTASection";

export default function HomePage() {
  return (
    <>
      {/* Skip to main content — accessibility */}
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] bg-[#F2CE1B] text-[#1C418C] font-bold px-4 py-2 rounded-lg text-sm"
      >
        Langsung ke konten utama
      </a>

      <Navigation />

      <main id="main-content" role="main">
        {/* 01 — Hero */}
        <HeroSection />

        {/* 02 — Pre-launch Form (PRIMARY CONVERSION) */}
        <PrelaunchForm />

        {/* 03 — Kekuatan Super */}
        <SuperpowersSection />

        {/* 04 — Product Benefits */}
        <BenefitsSection />

        {/* 05 — How It Works */}
        <HowItWorksSection />

        {/* 06 — Pricing */}
        <PricingSection />

        {/* 07 — Coverage & Service */}
        <CoverageSection />

        {/* 08 — FAQ */}
        <FAQSection />

        {/* 09 — Closing CTA */}
        <ClosingCTASection />
      </main>

      <Footer />
    </>
  );
}
