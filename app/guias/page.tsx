import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { SubpageHero } from "@/components/SubpageHero";
import {
  buildWhatsAppUrl,
  SITE_CONFIG,
  TECHNICAL_GUIDES,
} from "@/lib/korelec-data";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Guías Técnicas de Pantallas, Audio y Electrónica",
  description:
    "Respuestas claras de especialistas en Tecamachalco: por qué una Smart TV se escucha pero no se ve, foco rojo parpadeando, display roto, costo de reparar bocinas y protección de voltaje.",
  alternates: { canonical: "/guias" },
};

export default function GuiasPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Inicio", path: "/" },
    { name: "Guías Técnicas", path: "/guias" },
  ]);

  const articlesSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: TECHNICAL_GUIDES.map((g) => ({
      "@type": "Question",
      name: g.title,
      acceptedAnswer: {
        "@type": "Answer",
        text: `${g.directAnswer} ${g.bullets.join(" ")}`,
      },
    })),
  };

  return (
    <PageShell
      ctaTitle="¿Tu equipo presenta alguno de los síntomas descritos?"
      ctaSubtitle="Envíanos video corto o foto del problema por WhatsApp y te orientamos sin compromiso antes de trasladarlo."
      ctaWhatsapp="Hola KorElec., leí sus guías técnicas y quiero consultar sobre mi equipo."
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articlesSchema) }}
      />

      <SubpageHero
        breadcrumb="Guías Técnicas"
        badge="Centro de Conocimiento KorElec."
        titleBold="Guías claras para cuidar"
        titleLight="y diagnosticar tus equipos."
        description="Información práctica escrita sin rodeos para que tomes la mejor decisión antes de gastar en una pantalla nueva o cambiar piezas."
        ctaText="Consultar con Un Técnico"
        whatsappMessage="Hola KorElec., tengo una duda técnica sobre mi pantalla o equipo de audio."
      />

      <section className="bg-[#F4F7FC] py-16 text-[#0A1024] sm:py-20">
        <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6 lg:px-8">
          {TECHNICAL_GUIDES.map((guide) => (
            <article
              id={guide.slug}
              key={guide.slug}
              className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:border-[#2823BC]/50 hover:shadow-md sm:p-9"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2823BC]/25 bg-[#F4F7FC] px-3 py-1 font-mono text-xs font-semibold text-[#2823BC]">
                  <BookOpen className="h-3.5 w-3.5" /> {guide.tag}
                </span>
                <span className="font-mono text-xs text-slate-500">
                  {guide.readTime} · {SITE_CONFIG.brandName}
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0A1024] sm:text-3xl">
                <Link
                  href={`/guias/${guide.slug}`}
                  className="transition-colors hover:text-[#2823BC]"
                >
                  {guide.title}
                </Link>
              </h2>

              <div className="mt-4 rounded-xl border-l-4 border-[#2823BC] bg-[#F4F7FC] p-4 text-sm font-medium leading-relaxed text-slate-800 sm:text-[15px]">
                {guide.directAnswer}
              </div>

              <ul className="mt-5 space-y-2.5">
                {guide.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 text-sm font-normal leading-relaxed text-slate-600"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2823BC]"
                      strokeWidth={2}
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                <Link
                  href={`/guias/${guide.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-[#0A1024] transition-colors hover:border-[#2823BC] hover:text-[#2823BC]"
                >
                  <span>Leer guía completa y pasos</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <a
                  href={buildWhatsAppUrl(guide.whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2823BC] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#302C9B]"
                >
                  <span>{guide.ctaText}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
