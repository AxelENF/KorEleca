import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Building2, Check, Network, Receipt } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { SubpageHero } from "@/components/SubpageHero";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { buildWhatsAppUrl } from "@/lib/korelec-data";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Pólizas de Mantenimiento B2B y Redes Comerciales",
  description:
    "Pólizas mensuales para hoteles, escuelas, restaurantes y clínicas en Tecamachalco: mantenimiento de pantallas, proyectores, audio y redes WiFi certificadas con facturación.",
  alternates: { canonical: "/polizas-empresas" },
};

const PLANS = [
  {
    name: "Póliza Comercio / Consultorio",
    price: "Desde $1,500 / mes",
    target: "Farmacias, restaurantes, clínicas y oficinas",
    featured: false,
    features: [
      "Revisión preventiva trimestral de pantallas, sonido y red",
      "Atención prioritaria en taller frente al CIS",
      "Descuento preferencial en refacciones y mano de obra",
      "Pago con terminal bancaria y factura fiscal (RFC)",
    ],
  },
  {
    name: "Póliza Hotel / Escuela / Universidad",
    price: "$2,800 – $5,000 / mes",
    target: "Hoteles, colegios, universidades y salones",
    featured: true,
    features: [
      "Mantenimiento programado de pantallas en habitaciones y aulas",
      "Limpieza interna térmica de proyectores escolares y audio",
      "Bitácora de inventario y seguimiento mensual",
      "Factura fiscal y prioridad en atención técnica",
    ],
  },
  {
    name: "Proyecto de Red & WiFi Certificado",
    price: "Desde $3,500 MXN",
    target: "Negocios con fallas de internet o cableado desordenado",
    featured: false,
    features: [
      "Levantamiento y diseño de cobertura WiFi empresarial / Mesh",
      "Cableado estructurado con ejecución supervisada",
      "Certificación de nodos con tester profesional",
      "Separación de red interna (POS) vs. red de invitados",
    ],
  },
];

export default function PolizasEmpresasPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Inicio", path: "/" },
    { name: "Empresas y Pólizas", path: "/polizas-empresas" },
  ]);

  return (
    <PageShell
      ctaTitle="Agenda un levantamiento técnico para tu negocio o plantel"
      ctaSubtitle="Emitimos factura fiscal, aceptamos terminal bancaria y respaldamos cada proyecto junto con SnapGad Technology."
      ctaWhatsapp="Hola KorElec., quiero agendar levantamiento para póliza B2B o red comercial."
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <SubpageHero
        breadcrumb="Empresas y Pólizas"
        badge="Soluciones B2B · Facturación RFC"
        titleBold="Continuidad operativa"
        titleLight="para hoteles, escuelas y negocios."
        description="Olvídate de buscar técnicos informales cada vez que falla una pantalla, un proyector en clase o el WiFi de tu negocio. Operamos con pólizas preventivas, terminal y factura."
        ctaText="Solicitar Propuesta B2B"
        whatsappMessage="Hola KorElec., necesito cotización de póliza empresarial o red comercial."
      />

      <section className="bg-[#F4F7FC] py-16 text-[#0A1024] sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-slate-200 bg-white p-6 korelec-card-shadow sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Tilt3DCard className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F7FC] p-2">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#0A1024]">
                  <Image
                    src="/images/pillar-b2b-redes-3d.jpg"
                    alt="Gabinete de red ordenado con cableado azul y WiFi comercial KorElec"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              </Tilt3DCard>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#2823BC]/10 px-3 py-1 font-mono text-xs font-bold text-[#2823BC]">
                <Building2 className="h-3.5 w-3.5" /> Un Solo Proveedor Confiable
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#0A1024] sm:text-3xl">
                ¿Por qué empresas e instituciones{" "}
                <span className="text-[#2823BC]">
                  trabajan con KorElec.?
                </span>
              </h2>
              <p className="text-[15px] font-normal leading-relaxed text-slate-600">
                Unimos taller físico de pantallas, proyectores y sonido con
                ingeniería en redes y sistemas respaldada por{" "}
                <strong className="font-semibold text-[#0A1024]">
                  SnapGad Technology
                </strong>
                .
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-bold text-[#0A1024]">
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F4F7FC] p-3">
                  <Receipt className="h-4 w-4 text-[#2823BC]" /> Factura Fiscal (RFC)
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F4F7FC] p-3">
                  <Network className="h-4 w-4 text-[#2823BC]" /> Nodos Certificados
                </div>
              </div>
            </div>
          </div>

          <div id="redes" className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-3xl border bg-white p-7 ${
                  plan.featured
                    ? "border-2 border-[#2823BC] shadow-2xl shadow-[#2823BC]/15"
                    : "border-slate-200 korelec-card-shadow"
                }`}
              >
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2823BC]">
                    {plan.target}
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-[#0A1024]">
                    {plan.name}
                  </h3>
                  <div className="mt-2 text-2xl font-extrabold text-[#2823BC]">
                    {plan.price}
                  </div>
                  <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-5">
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2823BC]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Hola KorElec., me interesa cotizar: ${plan.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center justify-between rounded-full bg-[#2823BC] py-2.5 pl-5 pr-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#302C9B]"
                >
                  <span>Cotizar este plan</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#2823BC]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
