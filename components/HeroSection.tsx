"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Building2,
  Camera,
  CheckCircle2,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Tv,
  Volume2,
  Wrench,
} from "lucide-react";
import {
  HeroLogo3DStage,
  type HeroModeItem,
} from "@/components/HeroLogo3DStage";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/korelec-data";

const HERO_MODES: HeroModeItem[] = [
  {
    id: "pantallas",
    tab: "Smart TV 4K",
    headlineTop: "Revivimos tu",
    headlineAccent: "Smart TV 4K.",
    badge: "BACKLIGHT LED · FUENTE · MAIN",
    kpi: "30–90 días garantía",
    title: "Diagnóstico en banco sin cambiar tarjetas a ciegas",
    meta: "Revisión $150–$250 MXN · 100% abonable al reparar",
    image: "/images/pillar-smart-tv-3d.jpg",
    alt: "Smart TV 4K abierta en banco de pruebas con tiras LED encendidas",
    href: "/servicios#pantallas",
    whatsapp: "Hola KorElec., quiero cotizar reparación de mi Smart TV.",
    icon: Tv,
  },
  {
    id: "audio",
    tab: "Audio Pro",
    headlineTop: "Potencia real en tu",
    headlineAccent: "Audio Pro.",
    badge: "BAFLES · AMPLIS · CONSOLAS",
    kpi: "Banco de carga real",
    title: "Potencia y fidelidad para sonideros, salones e iglesias",
    meta: "Doméstico desde $500 · Audio pro tras medición",
    image: "/images/pillar-pro-audio-3d.jpg",
    alt: "Amplificador de rack 2U, mezcladora y bafle activo profesional",
    href: "/servicios#audio",
    whatsapp: "Hola KorElec., necesito revisar un amplificador o bafle activo.",
    icon: Volume2,
  },
  {
    id: "compraventa",
    tab: "Compraventa",
    headlineTop: "Compramos hoy tu",
    headlineAccent: "TV Descompuesta.",
    badge: "COMPRA HOY · VENTA 90D",
    kpi: "Pago hoy $300–$900",
    title: "Compramos tu pantalla dañada o tómala a cuenta",
    meta: "Pantallas restauradas y PCs probadas con 90 días de garantía",
    image: "/images/pillar-compraventa-3d.jpg",
    alt: "Smart TV 4K restaurada y PC de escritorio garantizadas",
    href: "/compraventa",
    whatsapp:
      "Hola KorElec., quiero vender mi TV descompuesta o cotizar equipo garantizado.",
    icon: RefreshCw,
  },
  {
    id: "empresas",
    tab: "Empresas B2B",
    headlineTop: "Respaldo técnico a tu",
    headlineAccent: "Red y Negocio.",
    badge: "PÓLIZAS · WIFI · FACTURA RFC",
    kpi: "Terminal y Factura RFC",
    title: "Mantenimiento a hoteles, escuelas y cableado certificado",
    meta: "Pólizas mensuales desde $1,500 MXN con soporte prioritario",
    image: "/images/pillar-b2b-redes-3d.jpg",
    alt: "Gabinete de red estructurado Cat6 y WiFi empresarial",
    href: "/polizas-empresas",
    whatsapp: "Hola KorElec., me interesa cotizar póliza B2B o red comercial.",
    icon: Building2,
  },
];

const AUTOPLAY_MS = 4800;

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const activeMode = HERO_MODES[activeIdx];

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (paused || prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_MODES.length);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [paused]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={heroRef}
      id="inicio"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden border-b border-white/15 bg-[linear-gradient(135deg,#0039E6_0%,#0057FF_38%,#2823BC_78%,#14116B_100%)] text-white"
      style={
        {
          "--mx": "72%",
          "--my": "38%",
        } as React.CSSProperties
      }
    >
      {/* Crisp Architectural Grid */}
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-35" />

      {/* Interactive Cursor Electric-Cyan Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(660px circle at var(--mx) var(--my), rgba(56,189,248,0.24), rgba(0,87,255,0.08) 45%, transparent 72%)",
        }}
      />

      {/* Ambient Depth Blooms */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-4%] h-[480px] w-[480px] rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.28) 0%, rgba(56,189,248,0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[-6%] h-[420px] w-[420px] rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(14,165,233,0.22) 0%, rgba(14,165,233,0) 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN — Kinetic Typography & High-Contrast Conversion */}
          <div className="min-w-0 lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-sm backdrop-blur-md">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-80" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>Tecamachalco · Frente al CIS · +28 Años de Oficio</span>
            </div>

            {/* Dynamic Synced Headline */}
            <div className="mt-5 min-h-[96px] sm:min-h-[120px] lg:min-h-[132px]">
              <AnimatePresence mode="wait">
                <motion.h1
                  key={activeMode.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="text-[40px] font-extrabold leading-[1.03] tracking-[-0.035em] text-white sm:text-[52px] lg:text-[60px]"
                >
                  <span className="block text-white">{activeMode.headlineTop}</span>
                  <span className="mt-1 block bg-gradient-to-r from-[#FFFFFF] via-[#BAE6FD] to-[#38BDF8] bg-clip-text text-transparent">
                    {activeMode.headlineAccent}
                  </span>
                </motion.h1>
              </AnimatePresence>
            </div>

            <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-blue-100 sm:text-[17.5px]">
              Más de 28 años de oficio práctico en electrónica. Revisamos
              primero con diagnóstico abonable, folio con 3 fotos al ingreso y
              garantía por escrito.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={buildWhatsAppUrl(activeMode.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-white py-2.5 pl-6 pr-2.5 text-sm font-extrabold text-[#0A1024] shadow-[0_18px_40px_rgba(0,0,0,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E0F2FE]"
              >
                <span>Cotizar ahora por WhatsApp</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0057FF] text-white transition-transform duration-200 group-hover:rotate-12">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
                </span>
              </a>

              <a
                href="#sintomas"
                className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-5 py-2.5 text-sm font-bold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20"
              >
                <span>Identificar mi falla</span>
                <ArrowDown className="h-4 w-4" strokeWidth={2.2} />
              </a>
            </div>

            {/* 3-Column Bento Trust Metrics Strip */}
            <div className="mt-7 grid grid-cols-3 gap-2 rounded-2xl border border-white/20 bg-[#070D28]/45 p-3.5 shadow-lg backdrop-blur-md sm:gap-4 sm:p-4">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-base font-extrabold tracking-tight text-[#7DD3FC] sm:text-lg">
                  <Wrench className="hidden h-4 w-4 shrink-0 sm:inline-block" />
                  <span>+28 años</span>
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-blue-100 sm:text-xs">
                  Oficio práctico
                </div>
              </div>

              <div className="min-w-0 border-l border-white/20 pl-2.5 sm:pl-4">
                <div className="flex items-center gap-1.5 text-base font-extrabold tracking-tight text-white sm:text-lg">
                  <Camera className="hidden h-4 w-4 shrink-0 text-[#7DD3FC] sm:inline-block" />
                  <span>$150–$250</span>
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-blue-100 sm:text-xs">
                  Revisión abonable
                </div>
              </div>

              <div className="min-w-0 border-l border-white/20 pl-2.5 sm:pl-4">
                <div className="flex items-center gap-1.5 text-base font-extrabold tracking-tight text-white sm:text-lg">
                  <CheckCircle2 className="hidden h-4 w-4 shrink-0 text-[#7DD3FC] sm:inline-block" />
                  <span>30–90 días</span>
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-blue-100 sm:text-xs">
                  Garantía escrita
                </div>
              </div>
            </div>

            {/* Compact Location + Coverage Bar */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-blue-100">
              <a
                href={SITE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <MapPin className="h-3.5 w-3.5 text-[#7DD3FC]" strokeWidth={2} />
                <span>{SITE_CONFIG.shortLocation}</span>
              </a>
              <span className="hidden h-3 w-[1px] bg-white/30 sm:inline-block" />
              <Link
                href="/cobertura"
                className="inline-flex items-center gap-1.5 font-bold text-[#BAE6FD] transition-colors hover:text-white hover:underline"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#7DD3FC]" strokeWidth={2} />
                <span>Atención a 12 municipios →</span>
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN — Interactive 3D KE Logo Sculpture + Live Mode Dock */}
          <div className="min-w-0 lg:col-span-6">
            <HeroLogo3DStage
              modes={HERO_MODES}
              activeIdx={activeIdx}
              onSelect={setActiveIdx}
              paused={paused}
              onPauseChange={setPaused}
              autoplayMs={AUTOPLAY_MS}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
