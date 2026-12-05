import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarClock, MapPin } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { RegionalCoverageVisual } from "@/components/RegionalCoverageVisual";
import { SubpageHero } from "@/components/SubpageHero";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import {
  buildWhatsAppUrl,
  SITE_CONFIG,
  TOTAL_MUNICIPALITIES,
  TOTAL_REGIONAL_POPULATION,
} from "@/lib/korelec-data";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title:
    "Cobertura Regional en 12 Municipios — Tecamachalco, Acatzingo, Tlacotepec y Quecholac",
  description:
    "Pre-orientación por WhatsApp y recepción formal en tienda frente al CIS Tecamachalco para habitantes de Tecamachalco, Acatzingo, Tlacotepec de Benito Juárez, Quecholac, Palmar de Bravo, Los Reyes de Juárez, Yehualtepec, Huixcolotla, General Felipe Ángeles, Tochtepec, Cuapiaxtla y Xochitlán.",
  alternates: { canonical: "/cobertura" },
};

export default function CoberturaPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Inicio", path: "/" },
    { name: "Cobertura Regional", path: "/cobertura" },
  ]);

  return (
    <PageShell
      ctaTitle="¿Vienes desde alguno de los 12 municipios de la región?"
      ctaSubtitle="Envíanos video o foto de la falla por WhatsApp antes de trasladarte para confirmar compatibilidad, horarios y disponibilidad de entrega."
      ctaWhatsapp="Hola KorElec., escribo desde un municipio vecino y quiero orientación antes de llevar mi equipo a taller."
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <SubpageHero
        breadcrumb="Cobertura Regional"
        badge="Región Tecamachalco y Centro-Oriente · +431k Hab."
        titleBold={`Atendemos ${TOTAL_MUNICIPALITIES} municipios`}
        titleLight="en nuestro centro técnico frente al CIS."
        description={`Pre-orientación por WhatsApp antes de viajar y atención ordenada en mostrador para ${TOTAL_REGIONAL_POPULATION} habitantes de Tecamachalco y toda la región centro-oriente de Puebla.`}
        ctaText="Consultar Horario y Cita"
        whatsappMessage="Hola KorElec., quiero confirmar horario de recepción y orientación previa antes de ir al taller."
      />

      <section className="bg-[#F4F7FC] py-16 text-[#0A1024] sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {/* Regional Reception Highlight */}
          <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Tilt3DCard className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F7FC] p-2">
                <RegionalCoverageVisual />
              </Tilt3DCard>
            </div>

            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#2823BC]/25 bg-[#F4F7FC] px-3.5 py-1 font-mono text-xs font-semibold text-[#2823BC]">
                <MapPin className="h-4 w-4" /> Recepción ordenada frente al CIS Tecamachalco
              </div>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#0A1024] sm:text-3xl">
                Municipios que nos visitan en taller{" "}
                <span className="text-[#2823BC]">(INEGI 2020)</span>
              </h2>
              <p className="mt-2.5 text-sm font-normal leading-relaxed text-slate-600">
                Si vienes de otro municipio, primero cuéntanos por WhatsApp qué falla presenta tu pantalla o audio: te indicamos viabilidad, qué revisar antes de salir y apartamos recepción en mostrador. La atención en sitio solo se acuerda directamente por WhatsApp según disponibilidad y tipo de equipo.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SITE_CONFIG.municipalitiesData.map((city) => (
              <article
                key={city.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2823BC] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#2823BC]">
                      <MapPin className="h-3.5 w-3.5" /> {city.distance}
                    </span>
                    <span className="rounded-full border border-slate-200 bg-[#F4F7FC] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-600">
                      {city.population} hab.
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-[#0A1024]">
                    <Link
                      href={`/cobertura/${city.slug}`}
                      className="transition-colors hover:text-[#2823BC]"
                    >
                      {city.name}
                    </Link>
                  </h3>

                  <div className="mt-3 flex items-start gap-2 text-xs font-medium text-slate-600">
                    <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-[#2823BC]" />
                    <span>{city.schedule}</span>
                  </div>

                  <p className="mt-3 border-t border-slate-200 pt-3 text-sm font-normal text-slate-600">
                    {city.highlights}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                  <Link
                    href={`/cobertura/${city.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A1024] transition-colors hover:text-[#2823BC]"
                  >
                    <span>Ver detalles y localidades</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <a
                    href={buildWhatsAppUrl(
                      `Hola KorElec., escribo desde ${city.name} y quiero pre-orientación o cita en tienda.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#2823BC] hover:underline"
                  >
                    <span>Consultar WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
