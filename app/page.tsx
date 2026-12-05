import { BlueContrastBand } from "@/components/BlueContrastBand";
import { BrandMarquee } from "@/components/BrandMarquee";
import { CapabilitiesGrid } from "@/components/CapabilitiesGrid";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { HeroSection } from "@/components/HeroSection";
import { InteractiveQuoteSwitcher } from "@/components/InteractiveQuoteSwitcher";
import { LocationCtaFooter } from "@/components/LocationCtaFooter";
import { MobileActionBar } from "@/components/MobileActionBar";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Showcase3DDeck } from "@/components/Showcase3DDeck";
import { SymptomConverter } from "@/components/SymptomConverter";
import { TestimonialsSlider } from "@/components/TestimonialsSlider";

export default function HomePage() {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-white pb-16 lg:pb-0">
      <ScrollProgress />
      <Navbar />
      <main className="w-full min-w-0 flex-1 overflow-x-clip">
        <HeroSection />
        <BrandMarquee />
        <SymptomConverter />
        <CapabilitiesGrid />
        <BlueContrastBand />
        <Showcase3DDeck />
        <InteractiveQuoteSwitcher />
        <TestimonialsSlider />
        <FaqAccordion />
      </main>
      <LocationCtaFooter />
      <FloatingWhatsApp />
      <MobileActionBar />
    </div>
  );
}
