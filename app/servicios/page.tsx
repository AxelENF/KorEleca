import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Ban,
  Building2,
  CheckCircle2,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Tv,
  Volume2,
} from "lucide-react";
import { OrbitalHubDiagram } from "@/components/OrbitalHubDiagram";
import { PageShell } from "@/components/PageShell";
import { RegionalCoverageVisual } from "@/components/RegionalCoverageVisual";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { buildWhatsAppUrl, SERVICES, SITE_CONFIG } from "@/lib/korelec-data";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Catálogo de Servicios Técnicos y Electrónica",
  description:
    "Reparación de pantallas Smart TV LED/4K, audio profesional, compraventa de TVs y PCs de escritorio, pre-orientación regional y redes comerciales en Tecamachalco.",
  alternates: { canonical: "/servicios" },
};

const PILLARS = [
  {
    id: "pantallas",
    pillarTag: "PILAR 01 · PANTALLAS SMART TV, LED Y 4K",
    titleBold: "Revisamos antes de gastar.",
    titleLight: "Sin cambiar tarjetas a ciegas.",
    summary:
      "Cambiamos juegos completos de tiras LED nuevas, reparamos fuentes de poder y tarjetas Main recuperables, y solo sustituimos placa cuando el daño lo exige.",
    image: "/images/pillar-smart-tv-3d.jpg",
    alt: "Panel abierto de Smart TV 4K con tiras LED encendidas y multímetro en KorElec",
    floatingTag: "Diagnóstico $150–$250 abonables",
    solves: [
      "Se escucha el audio pero la pantalla se ve negra o azulada",
      "No enciende o solo parpadea el LED rojo de standby",
      "Se reinicia en el logo o falla en puertos HDMI / WiFi",
    ],
    rangeLabel: "$700 – $2,200 MXN mano de obra + refacción",
    warrantyLabel: "30 a 90 días por escrito sobre etapa reparada",
    guideHref: "/guias/smart-tv-se-escucha-pero-pantalla-negra",
    guideLabel: "Guía: pantalla negra",
    whatsappMsg:
      "Hola KorElec., quiero cotizar revisión de una pantalla Smart TV / LED.",
    icon: Tv,
  },
  {
    id: "audio",
    pillarTag: "PILAR 02 · AUDIO DOMÉSTICO Y PROFESIONAL",
    titleBold: "Potencia firme y sin zumbidos",
    titleLight: "cuando más la necesitas.",
    summary:
      "Reparamos y damos mantenimiento térmico a bafles activos, amplificadores de potencia, consolas y audio para sonideros, salones e iglesias.",
    image: "/images/pillar-pro-audio-3d.jpg",
    alt: "Amplificador de rack, mezcladora y bafle activo con iluminación azul KorElec",
    floatingTag: "Prueba continua bajo carga",
    solves: [
      "Amplificador entra en modo Protect o pierde salida",
      "Bocina activa distorsiona, mete zumbido o baja volumen",
      "Limpieza térmica preventiva antes de eventos o fiestas",
    ],
    rangeLabel: "$500 – $1,400 doméstico · $1,500 – $8,000 audio pro",
    warrantyLabel: "30 a 60 días por escrito sobre etapa reparada",
    guideHref: "/guias/cuanto-cuesta-reparar-bocina-amplificada-o-amplificador",
    guideLabel: "Costos de audio pro",
    whatsappMsg:
      "Hola KorElec., necesito revisión o mantenimiento para equipo de audio / sonido.",
    icon: Volume2,
  },
  {
    id: "compraventa",
    pillarTag: "PILAR 03 · COMPRAVENTA GARANTIZADA",
    titleBold: "Compramos tu TV dañada hoy",
    titleLight: "o llévate equipo listo.",
    summary:
      "Si cambiar el display no conviene o tienes una pantalla guardada, la cotizamos el mismo día. También vendemos Smart TVs restauradas y PCs de escritorio probadas.",
    image: "/images/pillar-compraventa-3d.jpg",
    alt: "Smart TV 4K restaurada y PC de escritorio sobre superficie elegante",
    floatingTag: "Pago el mismo día · Garantía 90 días",
    solves: [
      "Compra de Smart TV apagada, sin imagen o estrellada reciente",
      "Pantallas restauradas probadas en banco listas para estrenar",
      "PCs de escritorio corporativas con SSD nuevo para oficina o negocio",
    ],
    rangeLabel: "Compra TV: $300–$900 · Equipos listos: $2,800–$6,500 MXN",
    warrantyLabel: "90 días de garantía por escrito en equipos restaurados",
    guideHref: "/compraventa",
    guideLabel: "Ir al cotizador de TVs",
    whatsappMsg:
      "Hola KorElec., me interesa vender una TV descompuesta o cotizar un equipo garantizado.",
    icon: RefreshCw,
  },
  {
    id: "redes",
    pillarTag: "PILAR 04 · EMPRESAS, PÓLIZAS Y REDES",
    titleBold: "Un solo proveedor serio",
    titleLight: "para hoteles, escuelas y negocios.",
    summary:
      "Pólizas preventivas mensuales para proyectores escolares, pantallas y audio comercial, además de cableado UTP certificado y redes WiFi Mesh.",
    image: "/images/pillar-b2b-redes-3d.jpg",
    alt: "Gabinete de red ordenado con cableado azul y punto de acceso WiFi",
    floatingTag: "Terminal bancaria y Factura RFC",
    solves: [
      "Limpieza térmica de proyectores y revisión de pantallas en sitio",
      "Red de clientes separada de red interna / punto de venta",
      "Cableado estructurado ordenado y certificado con tester",
    ],
    rangeLabel: "Pólizas desde $1,500/mes · Redes desde $3,500 MXN",
    warrantyLabel: "Atención prioritaria en taller y bitácora mensual",
    guideHref: "/polizas-empresas",
    guideLabel: "Ver planes B2B",
    whatsappMsg:
      "Hola KorElec., necesito cotizar póliza mensual de mantenimiento o red WiFi comercial.",
    icon: Building2,
  },
] as const;

export default function ServiciosPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Inicio", path: "/" },
    { name: "Servicios", path: "/servicios" },
  ]);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Servicios KorElec. Tecamachalco",
    itemListElement: SERVICES.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.title,
        description: s.description,
        provider: {
          "@type": "ElectronicsRepair",
          name: SITE_CONFIG.brandName,
        },
        areaServed: "Tecamachalco y 12 municipios de Puebla",
      },
    })),
  };

  return (
    <PageShell
      ctaTitle="¿Tu equipo presenta alguna de estas fallas?"
      ctaSubtitle="Envíanos marca, modelo o foto por WhatsApp y te damos orientación clara antes de venir frente al CIS."
      ctaWhatsapp="Hola KorElec., vi su catálogo de servicios y quiero cotizar una revisión."
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Light Split Hero + Orbital Hub */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-[#F4F7FC] via-white to-white py-16 text-[#0A1024] sm:py-20">
        <div className="bg-light-grid pointer-events-none absolute inset-0 opacity-80" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#2823BC]/20 bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2823BC] shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2823BC]" />
                Servicios · Tecamachalco frente al CIS
              </span>

              <h1 className="mt-5 text-3xl font-extrabold leading-[1.06] tracking-[-0.025em] text-[#0A1024] sm:text-5xl">
                <span>Cuatro especialidades. </span>
                <span className="text-[#2823BC]">
                  Un solo taller que sí responde.
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-slate-600 sm:text-lg">
                Más de 28 años de experiencia reparando pantallas y audio, ahora
                con recibo digital, 3 fotos al ingreso y garantía por escrito.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#pantallas"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2823BC] px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-[#2823BC]/25 transition-transform hover:-translate-y-0.5 hover:bg-[#302C9B]"
                >
                  <span>Explorar pilares</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={buildWhatsAppUrl(
                    "Hola KorElec., quiero cotizar un servicio."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0A1024] transition-colors hover:border-[#2823BC] hover:text-[#2823BC]"
                >
                  <span>Hablar por WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 text-[#2823BC]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <OrbitalHubDiagram />
            </div>
          </div>
        </div>
      </section>

      {/* 4 Asymmetric Alternating Pillars on Clean Light Canvas */}
      <section className="bg-white text-[#0A1024]">
        <div className="mx-auto max-w-7xl divide-y divide-slate-200 px-4 sm:px-6 lg:px-8">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            const reverse = idx % 2 === 1;
            return (
              <article
                id={pillar.id}
                key={pillar.id}
                className="scroll-mt-28 py-16 sm:py-24"
              >
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  {/* Text & Specs Column */}
                  <div
                    className={`min-w-0 lg:col-span-6 ${
                      reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2823BC]">
                      <Icon className="h-4 w-4" />
                      <span>{pillar.pillarTag}</span>
                    </div>

                    <h2 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0A1024] sm:text-4xl">
                      <span>{pillar.titleBold} </span>
                      <span className="text-[#2823BC]">
                        {pillar.titleLight}
                      </span>
                    </h2>

                    <p className="mt-4 text-[15px] font-normal leading-relaxed text-slate-600 sm:text-base">
                      {pillar.summary}
                    </p>

                    <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl border border-slate-200 bg-[#F4F7FC] p-4">
                        <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#2823BC]">
                          Lo que resolvemos
                        </div>
                        <ul className="mt-3 space-y-2">
                          {pillar.solves.map((s) => (
                            <li
                              key={s}
                              className="flex items-start gap-2 text-xs font-medium leading-relaxed text-slate-700"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2823BC]" />
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-col justify-between rounded-2xl bg-[#2823BC] p-4 text-white shadow-lg shadow-[#2823BC]/20">
                        <div>
                          <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#BAE6FD]">
                            Rango y Respaldo
                          </div>
                          <p className="mt-2.5 text-sm font-bold text-white">
                            {pillar.rangeLabel}
                          </p>
                        </div>
                        <p className="mt-4 border-t border-white/20 pt-3 text-xs font-normal text-blue-100">
                          {pillar.warrantyLabel}
                        </p>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-3.5">
                      <a
                        href={buildWhatsAppUrl(pillar.whatsappMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#2823BC] px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-[#2823BC]/25 transition-colors hover:bg-[#302C9B]"
                      >
                        <span>Cotizar por WhatsApp</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>

                      <Link
                        href={pillar.guideHref}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#0A1024] transition-colors hover:border-[#2823BC] hover:text-[#2823BC]"
                      >
                        <span>{pillar.guideLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* 3D Studio Visual Column */}
                  <div
                    className={`min-w-0 lg:col-span-6 ${
                      reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <Tilt3DCard className="overflow-hidden rounded-3xl border border-slate-200 bg-[#F4F7FC] p-3 korelec-card-shadow">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#0A1024]">
                        <Image
                          src={pillar.image}
                          alt={pillar.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 48vw"
                          className="object-cover"
                        />
                        <div className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-[#0A1024]/85 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#7DD3FC] backdrop-blur-md">
                          {pillar.floatingTag}
                        </div>
                      </div>
                    </Tilt3DCard>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Regional Attention (Zero Van / Freight Claims) + Honest Exclusions */}
      <section className="border-t border-slate-200 bg-[#F4F7FC] py-16 text-[#0A1024] sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 korelec-card-shadow sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <RegionalCoverageVisual />
            </div>

            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2823BC]">
                <MapPin className="h-4 w-4" /> Atención Regional · 12 Municipios
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                ¿Vienes de otro municipio? Escríbenos primero para que no des vuelta en balde
              </h2>
              <p className="mt-2.5 text-[15px] font-normal leading-relaxed text-slate-600">
                Antes de trasladar tu equipo desde Acatzingo, Tlacotepec,
                Quecholac, Palmar de Bravo o Huixcolotla, mándanos foto o video
                por WhatsApp. Te orientamos gratis y te recibimos rápido en Av.
                7 Oriente frente al CIS.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/cobertura"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2823BC] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#302C9B]"
                >
                  Ver 12 municipios atendidos <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <Ban className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <div className="text-xs leading-relaxed text-slate-700">
                <strong className="text-sm font-bold text-[#0A1024]">
                  Lo que no hacemos por honestidad técnica:
                </strong>{" "}
                No cambiamos paneles estrellados cuando cuestan casi lo de una
                TV nueva (mejor te la compramos), ni reparamos celulares o línea
                blanca.
              </div>
            </div>
            <Link
              href="/garantias-y-politicas"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-[#2823BC] hover:underline"
            >
              <ShieldCheck className="h-4 w-4" /> Ver reglas claras
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
