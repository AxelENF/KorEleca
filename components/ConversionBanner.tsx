import { ArrowUpRight, MapPin } from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/korelec-data";

export function ConversionBanner({
  eyebrow = "Atención Inmediata",
  title = "¿Listo para revisar tu equipo con garantía escrita?",
  subtitle = "Escríbenos por WhatsApp para cotizar en minutos o visítanos directamente frente al CIS en Tecamachalco.",
  ctaLabel = "Cotizar por WhatsApp",
  whatsappMessage = "Hola KorElec., quiero cotizar una revisión o servicio.",
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  whatsappMessage?: string;
}) {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="relative overflow-hidden rounded-3xl border border-[#2823BC]/30 p-8 text-white shadow-2xl shadow-[#2823BC]/20 sm:p-12"
          style={{
            background:
              "linear-gradient(135deg, #302C9B 0%, #2823BC 58%, #161369 100%)",
          }}
        >
          <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-45" />
          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#BAE6FD]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                {eyebrow}
              </span>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mt-3 text-base font-normal leading-relaxed text-blue-100">
                {subtitle}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3.5">
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-white py-2.5 pl-5 pr-2.5 text-sm font-bold text-[#2823BC] shadow-xl transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>{ctaLabel}</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#2823BC] text-white transition-transform duration-200 group-hover:rotate-12">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </span>
              </a>

              <a
                href={SITE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                <MapPin className="h-4 w-4 text-[#7DD3FC]" strokeWidth={1.75} />
                <span>Ver en Maps</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
