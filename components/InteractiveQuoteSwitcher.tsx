"use client";

import { useState } from "react";
import { ArrowUpRight, Check, MessageSquareText } from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/korelec-data";
import { cn } from "@/lib/utils";

const QUOTE_TYPES = [
  "Reparación de Pantalla / Smart TV",
  "Vender TV Descompuesta",
  "Reparación de Audio / Sonido",
  "Póliza Comercial (Hotel / Escuela / Negocio)",
  "Red / WiFi Comercial o PC Escritorio",
  "Otro servicio (escribir...)",
] as const;

const PLANS = [
  {
    id: "diagnostico",
    tag: "TALLER ELECTRÓNICO",
    title: "Diagnóstico Abonable",
    price: "$150 – $250",
    unit: "MXN",
    note: "Se abona 100% si autorizas reparar",
    featured: false,
    bullets: [
      "Revisión honesta de LEDs, fuente y tarjetas",
      "3 fotos de respaldo y folio al ingreso",
      "Presupuesto por WhatsApp sin sorpresas",
      "Garantía escrita de 30 a 90 días",
    ],
    ctaText: "Agendar revisión",
    whatsappMsg:
      "Hola KorElec., quiero llevar un equipo a diagnóstico frente al CIS.",
  },
  {
    id: "compraventa",
    tag: "MÁS BUSCADO · PAGO HOY",
    title: "Compramos tu TV Dañada",
    price: "$300 – $900",
    unit: "MXN",
    note: "O tómala a cuenta por equipo con 90d garantía",
    featured: true,
    bullets: [
      "Cotizamos hoy con foto de etiqueta trasera",
      "Recibimos apagadas o estrelladas recientes",
      "Venta de Smart TVs y PCs probadas en banco",
      "90 días de garantía escrita en equipos listos",
    ],
    ctaText: "Cotizar mi TV hoy",
    whatsappMsg:
      "Hola KorElec., quiero vender una TV descompuesta o cotizar equipo garantizado.",
  },
  {
    id: "poliza-b2b",
    tag: "EMPRESAS Y ESCUELAS",
    title: "Póliza Mensual B2B",
    price: "Desde $1,500",
    unit: "/ mes",
    note: "Terminal bancaria y factura RFC incluida",
    featured: false,
    bullets: [
      "Limpieza térmica de proyectores y pantallas",
      "Prioridad de taller y soporte en sitio",
      "Redes WiFi Mesh y cableado certificado",
      "Bitácora técnica para administración",
    ],
    ctaText: "Solicitar propuesta B2B",
    whatsappMsg:
      "Hola KorElec., me interesa cotizar una póliza mensual o red para negocio/escuela.",
  },
] as const;

const OTHER_SERVICE_VALUE = "Otro servicio (escribir...)";
const OTHER_MUNICIPALITY_VALUE = "Otro municipio / localidad (escribir...)";

export function InteractiveQuoteSwitcher() {
  const [quoteType, setQuoteType] = useState<string>(QUOTE_TYPES[0]);
  const [customService, setCustomService] = useState("");
  const [municipality, setMunicipality] = useState<string>(
    SITE_CONFIG.municipalities[0]
  );
  const [customMunicipality, setCustomMunicipality] = useState("");
  const [details, setDetails] = useState("");

  const resolvedService =
    quoteType === OTHER_SERVICE_VALUE
      ? customService.trim() || "Otro servicio (por describir)"
      : quoteType;

  const resolvedMunicipality =
    municipality === OTHER_MUNICIPALITY_VALUE
      ? customMunicipality.trim() || "Otra localidad / municipio"
      : municipality;

  const customWhatsAppMsg = `Hola KorElec., solicito cotización:\n• Servicio: ${resolvedService}\n• Municipio / Zona: ${resolvedMunicipality}\n• Detalle / Modelo / Falla: ${
    details.trim() || "Por confirmar en chat"
  }`;

  return (
    <section
      id="cotizador"
      className="border-b border-slate-200 bg-[#F4F7FC] py-20 text-[#0A1024] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#2823BC]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2823BC]" />
              Precios Transparentes
            </span>
            <h2 className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0A1024] sm:text-4xl lg:text-[44px]">
              Claro desde el{" "}
              <span className="text-[#2823BC]">primer mensaje.</span>
            </h2>
          </div>
          <p className="max-w-md text-[15px] font-medium leading-relaxed text-slate-600">
            Sin tarifas escondidas ni cobros sorpresa al final. Elige tu
            modalidad o arma tu mensaje libre directo a recepción.
          </p>
        </div>

        {/* 3 Transparent Light Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={cn(
                "flex flex-col justify-between rounded-3xl border bg-white p-7 transition-all duration-200 hover:-translate-y-1",
                plan.featured
                  ? "border-2 border-[#2823BC] shadow-2xl shadow-[#2823BC]/15"
                  : "border-slate-200 korelec-card-shadow hover:border-[#2823BC]/45"
              )}
            >
              <div>
                <span
                  className={cn(
                    "inline-block rounded-full px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em]",
                    plan.featured
                      ? "bg-[#2823BC] text-white"
                      : "bg-[#2823BC]/10 text-[#2823BC]"
                  )}
                >
                  {plan.tag}
                </span>

                <h3 className="mt-4 text-xl font-bold tracking-tight text-[#0A1024]">
                  {plan.title}
                </h3>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold tracking-tight text-[#0A1024] sm:text-4xl">
                    {plan.price}
                  </span>
                  <span className="font-mono text-xs text-slate-500">
                    {plan.unit}
                  </span>
                </div>
                <p className="mt-1.5 text-xs font-semibold text-[#2823BC]">
                  {plan.note}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-slate-200 pt-5">
                  {plan.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2823BC]"
                        strokeWidth={2.2}
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={buildWhatsAppUrl(plan.whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "mt-7 inline-flex items-center justify-center gap-2 rounded-full py-3 text-sm font-bold transition-all",
                  plan.featured
                    ? "bg-[#2823BC] text-white shadow-lg shadow-[#2823BC]/30 hover:bg-[#302C9B]"
                    : "border border-slate-300 bg-[#F4F7FC] text-[#0A1024] hover:border-[#2823BC] hover:bg-[#2823BC] hover:text-white"
                )}
              >
                <span>{plan.ctaText}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>

        {/* Quick WhatsApp Quote Builder with Free Custom Inputs (Punto #6) */}
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 korelec-card-shadow sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#2823BC]/10 text-[#2823BC]">
                <MessageSquareText className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="text-base font-extrabold text-[#0A1024]">
                  Cotizador Rápido Directo a WhatsApp
                </h3>
                <p className="text-xs font-medium text-slate-600">
                  Elige una opción o selecciona &quot;Otro (escribir...)&quot; para escribir libremente tu equipo o localidad.
                </p>
              </div>
            </div>
            <span className="rounded-full bg-[#2823BC]/10 px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#2823BC]">
              Respuesta el mismo día
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                ¿Qué servicio necesitas?
              </label>
              <select
                value={quoteType}
                onChange={(e) => setQuoteType(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-[#F4F7FC] px-3.5 py-2.5 text-sm font-medium text-[#0A1024] outline-none transition-colors focus:border-[#2823BC]"
              >
                {QUOTE_TYPES.map((q) => (
                  <option key={q} value={q}>
                    {q}
                  </option>
                ))}
              </select>
              {quoteType === OTHER_SERVICE_VALUE && (
                <input
                  type="text"
                  value={customService}
                  onChange={(e) => setCustomService(e.target.value)}
                  placeholder="Escribe el servicio o equipo que necesitas..."
                  className="mt-2 w-full rounded-xl border border-[#2823BC]/50 bg-white px-3.5 py-2 text-sm text-[#0A1024] placeholder:text-slate-400 outline-none focus:border-[#2823BC]"
                />
              )}
            </div>

            <div className="lg:col-span-3">
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Municipio / Zona
              </label>
              <select
                value={municipality}
                onChange={(e) => setMunicipality(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-[#F4F7FC] px-3.5 py-2.5 text-sm font-medium text-[#0A1024] outline-none transition-colors focus:border-[#2823BC]"
              >
                {SITE_CONFIG.municipalities.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
                <option value={OTHER_MUNICIPALITY_VALUE}>
                  {OTHER_MUNICIPALITY_VALUE}
                </option>
              </select>
              {municipality === OTHER_MUNICIPALITY_VALUE && (
                <input
                  type="text"
                  value={customMunicipality}
                  onChange={(e) => setCustomMunicipality(e.target.value)}
                  placeholder="Escribe tu localidad o municipio..."
                  className="mt-2 w-full rounded-xl border border-[#2823BC]/50 bg-white px-3.5 py-2 text-sm text-[#0A1024] placeholder:text-slate-400 outline-none focus:border-[#2823BC]"
                />
              )}
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Modelo o falla breve (opcional)
              </label>
              <input
                type="text"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder='Ej. Samsung 55" se oye sin imagen'
                className="w-full rounded-xl border border-slate-300 bg-[#F4F7FC] px-3.5 py-2.5 text-sm text-[#0A1024] placeholder:text-slate-400 outline-none transition-colors focus:border-[#2823BC]"
              />
            </div>

            <div className="flex items-start pt-0 sm:col-span-2 lg:col-span-2 lg:pt-6">
              <a
                href={buildWhatsAppUrl(customWhatsAppMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2823BC] px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#2823BC]/25 transition-colors hover:bg-[#302C9B]"
              >
                <span>Enviar</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
