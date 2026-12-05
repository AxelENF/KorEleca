import type { Metadata } from "next";
import { ShieldCheck, Wrench } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { SubpageHero } from "@/components/SubpageHero";
import { FORMAL_POLICIES } from "@/lib/korelec-data";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Garantías, Diagnóstico y Políticas de Servicio",
  description:
    "Conoce nuestras reglas claras de recepción, diagnóstico técnico ($150–$250 abonables), 3 fotografías de respaldo, garantía por escrito de 30–90 días y tiempos de entrega en KorElec.",
  alternates: { canonical: "/garantias-y-politicas" },
};

export default function GarantiasPoliticasPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Inicio", path: "/" },
    { name: "Garantías y Políticas", path: "/garantias-y-politicas" },
  ]);

  return (
    <PageShell
      ctaTitle="¿Tienes alguna duda sobre tu folio o garantía vigente?"
      ctaSubtitle="Escríbenos por WhatsApp compartiendo tu número de folio para darte seguimiento inmediato."
      ctaWhatsapp="Hola KorElec., quiero consultar el estatus o garantía de mi folio."
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <SubpageHero
        breadcrumb="Garantías y Políticas"
        badge="Trato Claro · Sin Letras Chiquitas"
        titleBold="Reglas claras que protegen"
        titleLight="tu equipo y tu inversión."
        description="En KorElec. trabajamos con orden y palabra. Unimos más de 28 años de experiencia reparando pantallas y sonido con reglas simples que protegen tu equipo y tu dinero."
        ctaText="Consultar Por WhatsApp"
        whatsappMessage="Hola KorElec., tengo una consulta sobre sus políticas o garantías."
      />

      <section className="bg-[#F4F7FC] py-16 text-[#0A1024] sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 rounded-3xl bg-gradient-to-br from-[#302C9B] to-[#2823BC] p-7 text-white shadow-2xl shadow-[#2823BC]/20 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-white">
                <Wrench className="h-5 w-5" />
              </span>
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7DD3FC]">
                  +28 Años de Trayectoria en Taller
                </span>
                <h2 className="mt-1 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                  Taller nuevo en imagen, con más de 28 años de oficio detrás
                </h2>
                <p className="mt-2.5 text-sm font-normal leading-relaxed text-blue-100 sm:text-[15px]">
                  KorElec. llega frente al CIS en Tecamachalco respaldado por
                  más de 28 años de experiencia práctica en electrónica — desde
                  las televisiones cuadradas de antes hasta las Smart TVs 4K y
                  equipos de sonido actuales, incluyendo trayectoria previa en
                  centros de servicio de marcas como Sony, Panasonic, Samsung y
                  LG. Revisamos con honestidad: si tu fuente o tarjeta se puede
                  reparar, se repara; si el daño exige cambiar pieza o no
                  conviene gastar, te lo decimos de frente.
                </p>
              </div>
            </div>
          </div>

          <div className="mb-8 flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#2823BC]/10 text-[#2823BC]">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#0A1024] sm:text-3xl">
                Reglas Vigentes de Recepción y Taller
              </h2>
              <p className="text-sm font-normal text-slate-600">
                Aplicables a todo equipo ingresado en mostrador frente al CIS.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {FORMAL_POLICIES.map((policy) => (
              <div
                key={policy.number}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-[#2823BC]/40 sm:p-7"
              >
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-mono text-lg font-bold text-[#2823BC]">
                    {policy.number}
                  </span>
                  <h3 className="text-lg font-bold text-[#0A1024] sm:text-xl">
                    {policy.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm font-normal leading-relaxed text-slate-600 sm:text-[15px]">
                  {policy.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
