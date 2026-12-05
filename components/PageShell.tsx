import { ConversionBanner } from "@/components/ConversionBanner";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { LocationCtaFooter } from "@/components/LocationCtaFooter";
import { MobileActionBar } from "@/components/MobileActionBar";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";

export function PageShell({
  children,
  ctaTitle,
  ctaSubtitle,
  ctaWhatsapp,
}: {
  children: React.ReactNode;
  ctaTitle?: string;
  ctaSubtitle?: string;
  ctaWhatsapp?: string;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip pb-16 lg:pb-0">
      <ScrollProgress />
      <Navbar />
      <main className="w-full min-w-0 flex-1 overflow-x-clip">{children}</main>
      <ConversionBanner
        title={ctaTitle}
        subtitle={ctaSubtitle}
        whatsappMessage={ctaWhatsapp}
      />
      <LocationCtaFooter />
      <FloatingWhatsApp />
      <MobileActionBar />
    </div>
  );
}
