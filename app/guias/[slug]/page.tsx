import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Coins,
  ListChecks,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { SubpageHero } from "@/components/SubpageHero";
import {
  buildWhatsAppUrl,
  SITE_CONFIG,
  TECHNICAL_GUIDES,
} from "@/lib/korelec-data";
import { buildBreadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return TECHNICAL_GUIDES.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = TECHNICAL_GUIDES.find((g) => g.slug === slug);

  if (!guide) {
    return { title: "Guía no encontrada" };
  }

  return {
    title: guide.title,
    description: guide.metaDescription,
    alternates: { canonical: `/guias/${guide.slug}` },
    openGraph: {
      title: `${guide.title} | ${SITE_CONFIG.brandName}`,
      description: guide.metaDescription,
      url: `${SITE_CONFIG.baseUrl}/guias/${guide.slug}`,
      locale: "es_MX",
      type: "article",
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = TECHNICAL_GUIDES.find((g) => g.slug === slug);

  if (!guide) {
    notFound();
  }

  const relatedGuides = TECHNICAL_GUIDES.filter((g) =>
    guide.relatedSlugs.includes(g.slug)
  );

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Inicio", path: "/" },
    { name: "Guías Técnicas", path: "/guias" },
    { name: guide.tag, path: `/guias/${guide.slug}` },
  ]);

  const articleAndHowToSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.metaDescription,
        datePublished: guide.updatedDate,
        dateModified: guide.updatedDate,
        author: {
          "@type": "Organization",
          name: SITE_CONFIG.brandName,
          url: SITE_CONFIG.baseUrl,
        },
        publisher: {
          "@id": `${SITE_CONFIG.baseUrl}/#business`,
        },
        mainEntityOfPage: `${SITE_CONFIG.baseUrl}/guias/${guide.slug}`,
      },
      {
        "@type": "HowTo",
        name: guide.title,
        description: guide.directAnswer,
        step: guide.steps.map((step, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: step.title,
          text: step.detail,
        })),
      },
    ],
  };

  return (
    <PageShell
      ctaTitle="¿Quieres que revisemos tu equipo con diagnóstico formal?"
      ctaSubtitle="El costo de revisión ($150–$250 MXN) se abona al 100% si autorizas reparar frente al CIS."
      ctaWhatsapp={guide.whatsappMsg}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleAndHowToSchema),
        }}
      />

      <SubpageHero
        breadcrumb={`Guías / ${guide.tag}`}
        badge={`${guide.tag} · ${guide.readTime}`}
        titleBold={guide.title}
        titleLight=""
        description={guide.metaDescription}
        ctaText={guide.ctaText}
        whatsappMessage={guide.whatsappMsg}
      />

      <section className="bg-[#F4F7FC] py-16 text-[#0A1024] sm:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
          <Link
            href="/guias"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-[#2823BC]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Volver a todas las guías técnicas
          </Link>

          <div className="rounded-3xl border-l-4 border-[#2823BC] bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#2823BC]">
              <BookOpen className="h-4 w-4" />
              Respuesta Técnica Directa
            </div>
            <p className="mt-3 text-base font-medium leading-relaxed text-[#0A1024] sm:text-lg">
              {guide.directAnswer}
            </p>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-[#302C9B] to-[#2823BC] p-6 text-white shadow-xl shadow-[#2823BC]/20 sm:p-7">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#7DD3FC]">
              <Coins className="h-4 w-4" />
              Costos Orientativos y Garantía en Tecamachalco
            </div>
            <p className="mt-2 text-sm font-medium leading-relaxed text-white sm:text-base">
              {guide.costSummary}
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#2823BC]">
              <ListChecks className="h-4 w-4" />
              Proceso Paso a Paso
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0A1024]">
              Qué revisar y cómo lo solucionamos en taller
            </h2>

            <div className="mt-6 space-y-4">
              {guide.steps.map((step, idx) => (
                <div
                  key={step.title}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-[#F4F7FC] p-5"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2823BC] font-mono text-xs font-bold text-white">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#0A1024]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-normal leading-relaxed text-slate-600">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                Puntos Clave del Técnico
              </h3>
              <ul className="mt-4 space-y-2.5">
                {guide.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 text-sm font-normal leading-relaxed text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2823BC]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-6">
              <a
                href={buildWhatsAppUrl(guide.whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#2823BC] px-6 py-3 text-xs font-bold text-white shadow-lg shadow-[#2823BC]/25 transition-colors hover:bg-[#302C9B]"
              >
                <span>{guide.ctaText}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                href="/cobertura"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A1024] hover:text-[#2823BC]"
              >
                Ver cobertura y horarios en 12 municipios
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {relatedGuides.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#0A1024]">
                Otras guías recomendadas
              </h2>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {relatedGuides.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/guias/${rel.slug}`}
                    className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-[#2823BC]"
                  >
                    <span className="font-mono text-[11px] font-semibold text-[#2823BC]">
                      {rel.tag} · {rel.readTime}
                    </span>
                    <h3 className="mt-2 text-base font-bold text-[#0A1024] group-hover:text-[#2823BC]">
                      {rel.title}
                    </h3>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-slate-500 group-hover:text-[#2823BC]">
                      Leer guía <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
