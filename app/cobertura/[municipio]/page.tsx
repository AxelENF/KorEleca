import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { SubpageHero } from "@/components/SubpageHero";
import { buildWhatsAppUrl, SERVICES, SITE_CONFIG } from "@/lib/korelec-data";
import { buildBreadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return SITE_CONFIG.municipalitiesData.map((city) => ({
    municipio: city.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ municipio: string }>;
}): Promise<Metadata> {
  const { municipio } = await params;
  const city = SITE_CONFIG.municipalitiesData.find(
    (m) => m.slug === municipio
  );

  if (!city) {
    return { title: "Zona no encontrada" };
  }

  return {
    title: `Reparación de Pantallas y Electrónica para ${city.name}, Puebla`,
    description: `Reparación de Smart TV, tiras LED, audio profesional y cómputo para clientes de ${city.name} (${city.population} hab.) en nuestro taller frente al CIS Tecamachalco. ${city.schedule}. ${city.visitNote}. Garantía escrita KorElec.`,
    alternates: { canonical: `/cobertura/${city.slug}` },
    openGraph: {
      title: `KorElec. para ${city.name}, Puebla — Reparación de Pantallas y Audio`,
      description: `${city.whyKorElec} ${city.schedule}.`,
      url: `${SITE_CONFIG.baseUrl}/cobertura/${city.slug}`,
      locale: "es_MX",
      type: "website",
    },
  };
}

export default async function MunicipioDetailPage({
  params,
}: {
  params: Promise<{ municipio: string }>;
}) {
  const { municipio } = await params;
  const currentIndex = SITE_CONFIG.municipalitiesData.findIndex(
    (m) => m.slug === municipio
  );

  if (currentIndex === -1) {
    notFound();
  }

  const city = SITE_CONFIG.municipalitiesData[currentIndex];
  const nearbyCities = SITE_CONFIG.municipalitiesData
    .filter((m) => m.slug !== city.slug)
    .slice(0, 4);

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Inicio", path: "/" },
    { name: "Cobertura Regional", path: "/cobertura" },
    { name: city.name, path: `/cobertura/${city.slug}` },
  ]);

  const localServiceSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `Reparación de Pantallas Smart TV, Audio y Cómputo para ${city.name}, Puebla`,
        description: `${city.whyKorElec} Atención a localidades como ${city.localities.join(", ")}.`,
        provider: {
          "@id": `${SITE_CONFIG.baseUrl}/#business`,
        },
        areaServed: {
          "@type": "City",
          name: `${city.name}, Puebla`,
          address: {
            "@type": "PostalAddress",
            addressLocality: city.name,
            addressRegion: "Puebla",
            addressCountry: "MX",
          },
        },
        serviceType: "Reparación de televisores, audio y electrónica",
      },
      {
        "@type": "FAQPage",
        mainEntity: city.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <PageShell
      ctaTitle={`¿Nos visitas desde ${city.name} con tu equipo?`}
      ctaSubtitle={`Escríbenos antes para confirmar horario (${city.schedule}) y recibir orientación previa antes de trasladarlo frente al CIS en Tecamachalco.`}
      ctaWhatsapp={`Hola KorElec., escribo desde ${city.name} y quiero pre-orientación o agendar revisión de mi equipo.`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localServiceSchema) }}
      />

      <SubpageHero
        breadcrumb={`Cobertura / ${city.name}`}
        badge={`${city.distance} · ${city.population} habitantes (INEGI)`}
        titleBold={`Reparación de pantallas y electrónica para ${city.name}`}
        titleLight="con garantía por escrito."
        description={city.whyKorElec}
        ctaText={`Consultar desde ${city.name}`}
        whatsappMessage={`Hola KorElec., me encuentro en ${city.name} y necesito cotizar servicio o apartar recepción.`}
      />

      <section className="bg-[#F4F7FC] py-16 text-[#0A1024] sm:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm lg:col-span-7 sm:p-9">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2823BC]/25 bg-[#F4F7FC] px-3 py-1 font-mono text-xs font-semibold text-[#2823BC]">
                <MessageCircle className="h-3.5 w-3.5" /> Pre-Orientación y Recepción en Tienda
              </span>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0A1024] sm:text-3xl">
                Cómo te atendemos si vienes desde {city.name}
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-[#F4F7FC] p-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <CalendarClock className="h-4 w-4 text-[#2823BC]" />
                    Horarios y Cita Previa
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-[#0A1024]">
                    {city.schedule}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-[#F4F7FC] p-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <MapPin className="h-4 w-4 text-[#2823BC]" />
                    Modalidad de Atención
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-[#2823BC]">
                    {city.visitNote}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-5">
                <h3 className="text-sm font-bold text-[#0A1024]">
                  Localidades y zonas de {city.name} que atendemos en mostrador:
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {city.localities.map((loc) => (
                    <span
                      key={loc}
                      className="rounded-full border border-slate-200 bg-[#F4F7FC] px-3.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {loc}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#302C9B] to-[#2823BC] p-7 text-white shadow-xl shadow-[#2823BC]/20 lg:col-span-5 sm:p-9">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#7DD3FC]">
                  <ShieldCheck className="h-4 w-4" />
                  +28 Años de Oficio Real
                </div>
                <h3 className="mt-3 text-2xl font-bold text-white">
                  Qué equipos revisamos para clientes de {city.name}
                </h3>
                <ul className="mt-5 space-y-3">
                  {SERVICES.slice(0, 4).map((service) => (
                    <li
                      key={service.id}
                      className="flex items-start gap-2.5 text-sm font-normal text-blue-100"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                      <span>
                        <strong className="font-semibold text-white">
                          {service.title}:
                        </strong>{" "}
                        {service.highlight}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Hola KorElec., quiero orientación y apartar recepción viniendo desde ${city.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#2823BC] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-blue-50"
              >
                <span>Solicitar atención desde {city.name}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <h2 className="text-2xl font-bold tracking-tight text-[#0A1024]">
              Preguntas frecuentes desde {city.name}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              {city.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-200 bg-[#F4F7FC] p-5"
                >
                  <h3 className="text-base font-bold text-[#0A1024]">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm font-normal leading-relaxed text-slate-600">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="text-lg font-bold text-[#0A1024]">
                Otras zonas cercanas que atendemos en KorElec.
              </h3>
              <p className="mt-1 text-xs font-normal text-slate-600">
                Consulta tiempos de traslado, localidades y citas para otros municipios.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {nearbyCities.map((other) => (
                <Link
                  key={other.slug}
                  href={`/cobertura/${other.slug}`}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-[#F4F7FC] px-3.5 py-1.5 text-xs font-semibold text-[#0A1024] transition-colors hover:border-[#2823BC] hover:text-[#2823BC]"
                >
                  <span>{other.name}</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              ))}
              <Link
                href="/cobertura"
                className="inline-flex items-center gap-1 rounded-full bg-[#2823BC] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#302C9B]"
              >
                Ver los 12 municipios
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
