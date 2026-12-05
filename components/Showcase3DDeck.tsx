"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  MessageSquareCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface DeckSlide {
  id: string;
  tag: string;
  title: string;
  summary: string;
  bullet: string;
  image?: string;
  uiMockup?: "folio-intake" | "whatsapp-approval";
  href: string;
  cta: string;
}

const DECK_SLIDES: DeckSlide[] = [
  {
    id: "recepcion",
    tag: "PASO 01 · RECEPCIÓN",
    title: "3 Fotografías y Folio Digital al Ingreso",
    summary:
      "Documentamos frente, etiqueta trasera y estado físico de tu equipo en mostrador frente al CIS para tu total tranquilidad.",
    bullet: "Comprobante claro desde el minuto 1",
    uiMockup: "folio-intake",
    href: "/garantias-y-politicas",
    cta: "Ver reglas de ingreso",
  },
  {
    id: "banco",
    tag: "PASO 02 · BANCO TÉCNICO",
    title: "Medición Real Antes de Gastar en Piezas",
    summary:
      "Más de 28 años de oficio midiendo fuentes, tiras LED y placas en banco para reparar lo recuperable y no adivinar fallas.",
    bullet: "Diagnóstico $150–$250 MXN 100% abonables",
    image: "/images/lab-microsoldering.jpg",
    href: "/servicios#pantallas",
    cta: "Ver servicio en taller",
  },
  {
    id: "autorizacion",
    tag: "PASO 03 · WHATSAPP",
    title: "Presupuesto Claro Antes de Tocar Refacciones",
    summary:
      "Te enviamos el dictamen y monto exacto por escrito a tu WhatsApp. Nada avanza ni se cobra sin tu autorización expresa.",
    bullet: "Cero sorpresas ni cobros ocultos",
    uiMockup: "whatsapp-approval",
    href: "/garantias-y-politicas",
    cta: "Cómo autorizas tu equipo",
  },
  {
    id: "entrega",
    tag: "PASO 04 · ENTREGA PROBADA",
    title: "Prueba Completa y Garantía por Escrito",
    summary:
      "Encendemos y probamos tu pantalla, audio o PC frente a ti al recogerla, respaldada con garantía escrita de 30 a 90 días.",
    bullet: "Efectivo, transferencia, tarjeta o factura",
    image: "/images/smart-tv-4k-repair.jpg",
    href: "/cobertura",
    cta: "Ver cobertura en 12 municipios",
  },
];

function FolioIntakeVisual() {
  const captures = [
    { step: "01", label: "Frente", detail: "Estado de display y marco" },
    { step: "02", label: "Etiqueta", detail: "Modelo y número de serie" },
    { step: "03", label: "Estética", detail: "Respaldo de carcasa" },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-[#EEF3FF] via-white to-[#F4F7FC] p-5 text-[#0A1024]">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#2823BC] text-white">
            <FileCheck2 className="h-4 w-4" />
          </span>
          <div>
            <div className="text-xs font-extrabold text-[#0A1024]">
              Folio Digital #KE-0148
            </div>
            <div className="font-mono text-[10px] font-semibold text-[#2823BC]">
              Registro fotográfico de recepción
            </div>
          </div>
        </div>
        <span className="rounded-full bg-[#2823BC]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#2823BC]">
          Paso 01
        </span>
      </div>

      <div className="my-3 grid grid-cols-3 gap-2.5">
        {captures.map((cap) => (
          <div
            key={cap.step}
            className="flex flex-col justify-between rounded-xl border border-[#2823BC]/20 bg-white p-3 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold text-[#2823BC]">
                FOTO {cap.step}
              </span>
              <Camera className="h-3.5 w-3.5 text-[#2823BC]" />
            </div>
            <div className="mt-2.5">
              <div className="text-xs font-extrabold text-[#0A1024]">
                {cap.label}
              </div>
              <div className="mt-0.5 text-[10.5px] font-medium leading-tight text-slate-600">
                {cap.detail}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] font-bold text-emerald-800">
        <span>3 fotos registradas · Cero confusiones al entregar</span>
        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
      </div>
    </div>
  );
}

function WhatsAppApprovalVisual() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-[#F4F7FC] via-white to-[#E8EEFF] p-5 text-[#0A1024]">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#2823BC] text-white">
            <MessageSquareCheck className="h-4 w-4" />
          </span>
          <div>
            <div className="text-xs font-bold text-[#0A1024]">Recepción KorElec.</div>
            <div className="font-mono text-[10px] text-emerald-600">En línea · Folio KE-0148</div>
          </div>
        </div>
        <span className="rounded-full bg-[#2823BC]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#2823BC]">
          Paso 03
        </span>
      </div>

      <div className="my-3 space-y-2.5">
        <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 shadow-sm">
          Revisamos tu Smart TV 55&quot;: el display está sano y fallaron 2 tiras
          LED. El juego completo nuevo queda con{" "}
          <strong className="text-[#0A1024]">90 días de garantía</strong> y se
          abona tu revisión. ¿Autorizas?
        </div>

        <div className="ml-auto max-w-[78%] rounded-2xl rounded-tr-sm bg-[#2823BC] px-3.5 py-2.5 text-xs font-semibold text-white shadow-md">
          Sí, autorizado por completo. ¿Para qué día queda lista? ✓✓
        </div>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] font-semibold text-emerald-800">
        <span>Presupuesto aprobado · Sin cargos sorpresa</span>
        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
      </div>
    </div>
  );
}

export function Showcase3DDeck() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const total = DECK_SLIDES.length;

  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || prefersReduced) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % total);
    }, 6000);
    return () => window.clearInterval(id);
  }, [paused, total]);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
    setPaused(true);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (dx > 45) prev();
    else if (dx < -45) next();
  };

  const getOffset = (idx: number) => {
    let diff = idx - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="flujos"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden border-b border-slate-200 bg-white py-20 text-[#0A1024] sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#2823BC]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2823BC]" />
              Así Trabajamos · Desliza para Ver
            </span>
            <h2 className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0A1024] sm:text-4xl lg:text-[44px]">
              Cada paso{" "}
              <span className="text-[#2823BC]">
                pensado para darte certeza.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Tarjeta anterior"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-[#F4F7FC] text-[#0A1024] transition-colors hover:border-[#2823BC] hover:bg-[#2823BC] hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Siguiente tarjeta"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-[#F4F7FC] text-[#0A1024] transition-colors hover:border-[#2823BC] hover:bg-[#2823BC] hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Desktop 3D Cover-Flow Perspective Stage — Swipe & Mouse-Drag Enabled */}
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            dragStartX.current = null;
          }}
          className="relative hidden h-[495px] cursor-grab touch-pan-y select-none items-center justify-center active:cursor-grabbing md:flex"
          style={{ perspective: "1250px" }}
        >
          {DECK_SLIDES.map((slide, idx) => {
            const offset = getOffset(idx);
            const isCenter = offset === 0;
            const isVisible = Math.abs(offset) <= 1;

            const translateX = offset * 355;
            const translateZ = isCenter ? 40 : -110;
            const rotateY = offset === 0 ? 0 : offset < 0 ? 18 : -18;
            const scale = isCenter ? 1 : 0.88;

            return (
              <div
                key={slide.id}
                onClick={() => !isCenter && setActive(idx)}
                style={{
                  transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  zIndex: isCenter ? 30 : 20 - Math.abs(offset),
                  opacity: isVisible ? (isCenter ? 1 : 0.52) : 0,
                  pointerEvents: isVisible ? "auto" : "none",
                }}
                className={cn(
                  "absolute w-full max-w-[560px] rounded-3xl border bg-white p-5 transition-all duration-500 ease-out",
                  isCenter
                    ? "border-[#2823BC] shadow-[0_28px_70px_-15px_rgba(40,35,188,0.28)]"
                    : "cursor-pointer border-slate-200 hover:border-[#2823BC]/50"
                )}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F4F7FC]">
                  {slide.uiMockup === "folio-intake" ? (
                    <FolioIntakeVisual />
                  ) : slide.uiMockup === "whatsapp-approval" ? (
                    <WhatsAppApprovalVisual />
                  ) : slide.image ? (
                    <>
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        fill
                        sizes="520px"
                        draggable={false}
                        className="object-cover"
                      />
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-[#2823BC]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                        {slide.tag}
                      </span>
                    </>
                  ) : null}
                </div>

                <div className="mt-4">
                  <h3 className="text-xl font-extrabold tracking-tight text-[#0A1024]">
                    {slide.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-slate-600">
                    {slide.summary}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-4 border-t border-slate-200 pt-3.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2823BC]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {slide.bullet}
                    </span>
                    <Link
                      href={slide.href}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#2823BC] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#302C9B]"
                    >
                      <span>{slide.cta}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Swipeable Card */}
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            dragStartX.current = null;
          }}
          className="touch-pan-y select-none md:hidden"
        >
          {(() => {
            const slide = DECK_SLIDES[active];
            return (
              <div className="rounded-3xl border border-[#2823BC] bg-white p-4 korelec-card-shadow">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#F4F7FC]">
                  {slide.uiMockup === "folio-intake" ? (
                    <FolioIntakeVisual />
                  ) : slide.uiMockup === "whatsapp-approval" ? (
                    <WhatsAppApprovalVisual />
                  ) : slide.image ? (
                    <>
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        fill
                        sizes="100vw"
                        draggable={false}
                        className="object-cover"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-[#2823BC]/95 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                        {slide.tag}
                      </span>
                    </>
                  ) : null}
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-[#0A1024]">
                  {slide.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-slate-600">
                  {slide.summary}
                </p>
                <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-[#2823BC]">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>{slide.bullet}</span>
                </div>
                <Link
                  href={slide.href}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2823BC] py-2.5 text-xs font-bold text-white"
                >
                  <span>{slide.cta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            );
          })()}
        </div>

        {/* Dots Indicator */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {DECK_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Ir a ${s.title}`}
              className={cn(
                "h-2 rounded-full transition-all",
                active === idx
                  ? "w-7 bg-[#2823BC]"
                  : "w-2 bg-slate-300 hover:bg-slate-400"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
