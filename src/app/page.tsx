import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { PrelaunchSection } from "@/components/sections/PrelaunchSection";
import { ProblemSolutionSection } from "@/components/sections/ProblemSolutionSection";
import { CaraKerjaSection } from "@/components/sections/CaraKerjaSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { ClosingCTASection } from "@/components/sections/ClosingCTASection";

export default function HomePage() {
  return (
    <>
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] bg-[#F2CE1B] text-[#343B43] font-bold px-4 py-2 rounded-lg text-sm"
      >
        Langsung ke konten utama
      </a>

      <Navigation />

      <main id="main-content" role="main">
        <HeroSection />
        <PrelaunchSection />
        <ProblemSolutionSection />
        <CaraKerjaSection />
        <PricingSection />
        <FAQSection />
        <ClosingCTASection />
      </main>

      <Footer />
    </>
  );
}