"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MonitorOff, RefreshCw, Tv, Volume2 } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/korelec-data";
import { cn } from "@/lib/utils";

interface SymptomOption {
  id: string;
  index: string;
  prompt: string;
  title: string;
  firstCheck: string;
  summary: string;
  rangeNote: string;
  sceneImage: string;
  sceneAlt: string;
  sceneBadge: string;
  ctaText: string;
  href: string;
  whatsappMsg: string;
  icon: typeof Tv;
}

const SYMPTOMS: SymptomOption[] = [
  {
    id: "audio-sin-imagen",
    index: "01",
    prompt: "Mi pantalla se escucha pero se ve negra o muy azulada.",
    title: "Panel sano — falla común en tiras LED o fuente",
    firstCheck:
      "Medimos voltaje de retroiluminación y probamos tira por tira antes de darte presupuesto.",
    summary:
      "En la mayoría de Smart TVs Samsung, LG, Hisense y TCL el display está intacto. Cambiamos el juego completo de tiras LED nuevas con garantía por escrito.",
    rangeNote: "Revisión $150–$250 MXN abonables al 100% si autorizas reparar",
    sceneImage: "/images/symptom-01-leds.jpg",
    sceneAlt: "Técnico midiendo tiras LED nuevas dentro de chasis de Smart TV",
    sceneBadge: "Prueba real de Backlight LED",
    ctaText: "Cotizar revisión de LEDs",
    href: "/servicios#pantallas",
    whatsappMsg:
      "Hola KorElec., mi Smart TV se escucha pero la pantalla se ve negra o azulada. Quiero cotizar.",
    icon: Tv,
  },
  {
    id: "no-enciende",
    index: "02",
    prompt: "No enciende o solo parpadea el foco rojo de abajo.",
    title: "Protección activa en fuente o tarjeta Main",
    firstCheck:
      "Medimos voltajes de standby (3.3V/5V) y cortos en placa para saber si reparamos tarjeta o conviene reemplazo.",
    summary:
      "Te decimos de frente tras revisar si la fuente/Main tiene reparación directa o si requiere sustitución de tarjeta completa.",
    rangeNote: "Presupuesto previo por WhatsApp sin gastar antes",
    sceneImage: "/images/symptom-02-foco-rojo.jpg",
    sceneAlt: "Medición de fuente de poder y tarjeta Main con foco rojo de standby",
    sceneBadge: "Medición de Fuente y Standby",
    ctaText: "Agendar revisión en taller",
    href: "/guias/smart-tv-no-enciende-parpadea-foco-rojo",
    whatsappMsg:
      "Hola KorElec., mi pantalla no enciende o solo parpadea el foco rojo. Quiero agendar revisión.",
    icon: MonitorOff,
  },
  {
    id: "audio-pro",
    index: "03",
    prompt: "Mi bafle activo o amplificador mete zumbido, distorsión o entra en Protect.",
    title: "Servicio rápido a audio de potencia y sonido",
    firstCheck:
      "Probamos fuente, transistores de salida y disipación térmica en banco de carga controlada.",
    summary:
      "Atendemos equipos de sonideros, iglesias, salones y músicos de toda la región con fechas claras para no frenar tus eventos.",
    rangeNote: "Audio doméstico desde $500 · Audio pro tras medición en banco",
    sceneImage: "/images/pro-audio-amp.jpg",
    sceneAlt: "Módulo de audio profesional, mezcladora y bafle activo en banco de prueba",
    sceneBadge: "Banco de Potencia y Consolas",
    ctaText: "Cotizar servicio de audio",
    href: "/servicios#audio",
    whatsappMsg:
      "Hola KorElec., necesito revisar un amplificador o bocina amplificada.",
    icon: Volume2,
  },
  {
    id: "estrellada-venta",
    index: "04",
    prompt: "Se estrelló el cristal o tengo una TV guardada que quiero vender hoy.",
    title: "No tires tu pantalla — te la compramos el mismo día",
    firstCheck:
      "Mandando foto de la etiqueta trasera por WhatsApp revisamos si nos sirven sus tarjetas.",
    summary:
      "Cambiar un cristal estrellado casi nunca conviene económicamente; te pagamos $300–$900 MXN o la tomamos a cuenta por una restaurada con 90 días de garantía.",
    rangeNote: "Pago inmediato en efectivo o transferencia tras revisión rápida",
    sceneImage: "/images/pillar-compraventa-3d.jpg",
    sceneAlt: "Smart TV 4K restaurada y PC de escritorio garantizadas en KorElec",
    sceneBadge: "Compra y Toma a Cuenta Hoy",
    ctaText: "Cotizar venta de mi TV",
    href: "/compraventa",
    whatsappMsg:
      "Hola KorElec., tengo una pantalla con falla o display roto y quiero cotizar compraventa.",
    icon: RefreshCw,
  },
];

export function SymptomConverter() {
  const [selectedId, setSelectedId] = useState(SYMPTOMS[0].id);
  const active = SYMPTOMS.find((s) => s.id === selectedId) ?? SYMPTOMS[0];

  return (
    <section
      id="sintomas"
      className="relative overflow-hidden border-b border-slate-200 bg-white py-16 text-[#0A1024] sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#2823BC]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2823BC]" />
            Empieza por tu Falla
          </span>
          <h2 className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0A1024] sm:text-4xl lg:text-[44px]">
            Elige lo que más se{" "}
            <span className="text-[#2823BC]">parece a tu caso.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Selector List — balanced 4 equal rows matching diagnostic card height */}
          <div className="grid grid-cols-1 gap-3.5 lg:col-span-5 lg:grid-rows-4">
            {SYMPTOMS.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={cn(
                    "group flex h-full w-full items-center gap-4 rounded-2xl border px-5 py-5 text-left transition-all duration-200",
                    isSelected
                      ? "border-[#2823BC] bg-[#2823BC]/[0.07] shadow-md shadow-[#2823BC]/10"
                      : "border-slate-200 bg-[#F4F7FC] hover:border-[#2823BC]/40 hover:bg-white"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold transition-colors",
                      isSelected
                        ? "bg-[#2823BC] text-white"
                        : "bg-white text-slate-700 shadow-sm group-hover:text-[#2823BC]"
                    )}
                  >
                    {item.index}
                  </span>
                  <div className="flex-1">
                    <span
                      className={cn(
                        "block text-[15px] font-bold leading-snug",
                        isSelected ? "text-[#0A1024]" : "text-slate-800"
                      )}
                    >
                      {item.prompt}
                    </span>
                    <span className="mt-1 block text-xs font-medium text-slate-500">
                      {item.sceneBadge}
                    </span>
                  </div>
                  <ArrowRight
                    className={cn(
                      "h-4 w-4 shrink-0 transition-transform",
                      isSelected
                        ? "translate-x-0.5 text-[#2823BC]"
                        : "text-slate-400 group-hover:text-[#2823BC]"
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Live Visual + Diagnostic Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#2823BC]/25 bg-white p-5 korelec-card-shadow sm:p-7"
              >
                <div>
                  {/* Dynamic Visual Scene representing exact fault/work */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-900">
                    <Image
                      src={active.sceneImage}
                      alt={active.sceneAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(10,16,36,0.05) 45%, rgba(10,16,36,0.7) 100%)",
                      }}
                    />
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#2823BC]/95 px-3.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md">
                      <active.icon className="h-3.5 w-3.5 text-[#7DD3FC]" />
                      {active.sceneBadge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-[#0A1024]">
                    {active.title}
                  </h3>

                  <p className="mt-2.5 text-[15px] font-medium leading-relaxed text-slate-600">
                    {active.summary}
                  </p>

                  <div className="mt-4 rounded-xl border border-slate-200 bg-[#F4F7FC] p-4">
                    <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#2823BC]">
                      Qué revisamos primero
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#0A1024]">
                      {active.firstCheck}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col justify-between gap-4 border-t border-slate-200 pt-4 sm:flex-row sm:items-center">
                  <span className="text-xs font-semibold text-slate-600">
                    {active.rangeNote}
                  </span>

                  <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                    <Link
                      href={active.href}
                      className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#0A1024] transition-colors hover:border-[#2823BC] hover:text-[#2823BC]"
                    >
                      Ver detalle
                    </Link>

                    <a
                      href={buildWhatsAppUrl(active.whatsappMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#2823BC] px-4 py-2 text-xs font-bold text-white shadow-lg shadow-[#2823BC]/25 transition-colors hover:bg-[#302C9B]"
                    >
                      <span>{active.ctaText}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
