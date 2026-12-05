"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface HeroModeItem {
  id: string;
  tab: string;
  headlineTop: string;
  headlineAccent: string;
  badge: string;
  kpi: string;
  title: string;
  meta: string;
  image: string;
  alt: string;
  href: string;
  whatsapp: string;
  icon: LucideIcon;
}

const EXTRUSION_LAYERS = [
  { z: -28, kFill: "#060B2E", eFill: "#05204D", opacity: 0.92 },
  { z: -24, kFill: "#0A1247", eFill: "#063270", opacity: 0.94 },
  { z: -20, kFill: "#101B63", eFill: "#084894", opacity: 0.96 },
  { z: -16, kFill: "#162580", eFill: "#0B5FB8", opacity: 0.98 },
  { z: -12, kFill: "#1E339E", eFill: "#0E77DB", opacity: 1 },
  { z: -8, kFill: "#2A47BF", eFill: "#1B94F2", opacity: 1 },
  { z: -4, kFill: "#4B6EE8", eFill: "#38BDF8", opacity: 1 },
];

export function HeroLogo3DStage({
  modes,
  activeIdx,
  onSelect,
  paused,
  onPauseChange,
  autoplayMs,
}: {
  modes: HeroModeItem[];
  activeIdx: number;
  onSelect: (idx: number) => void;
  paused: boolean;
  onPauseChange: (paused: boolean) => void;
  autoplayMs: number;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const rotXTo = useRef<((val: number) => gsap.core.Tween) | null>(null);
  const rotYTo = useRef<((val: number) => gsap.core.Tween) | null>(null);
  const gradUid = useId();
  const kFaceId = `ke-k-${gradUid}`;
  const eFaceId = `ke-e-${gradUid}`;
  const sheenMaskId = `ke-mask-${gradUid}`;

  const activeMode = modes[activeIdx];

  useEffect(() => {
    const rig = rigRef.current;
    if (!rig) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Dramatic hero resting angle showing real 3D extrusion thickness immediately
    gsap.set(rig, { rotateX: 7, rotateY: -12 });

    if (prefersReduced) return;

    rotXTo.current = gsap.quickTo(rig, "rotateX", {
      duration: 0.55,
      ease: "power3.out",
    });
    rotYTo.current = gsap.quickTo(rig, "rotateY", {
      duration: 0.55,
      ease: "power3.out",
    });
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el || !rotXTo.current || !rotYTo.current) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rotXTo.current(-ny * 20 + 4);
    rotYTo.current(nx * 26 - 6);
  };

  const handleMouseLeave = () => {
    rotXTo.current?.(7);
    rotYTo.current?.(-12);
  };

  return (
    <div
      className="flex flex-col gap-4"
      onMouseEnter={() => onPauseChange(true)}
      onMouseLeave={() => {
        onPauseChange(false);
        handleMouseLeave();
      }}
    >
      {/* 3D Extruded KE Emblem Sculpture Stage */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        className="relative flex h-[280px] w-full items-center justify-center sm:h-[325px] lg:h-[345px]"
        style={{ perspective: "1200px" }}
      >
        {/* Top-Left Live HUD Spec Pill */}
        <div className="pointer-events-none absolute left-1 top-1 z-30 hidden items-center gap-2 rounded-full border border-white/25 bg-[#070E2B]/75 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#BAE6FD] shadow-lg backdrop-blur-md sm:inline-flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
          <span>{activeMode.badge}</span>
        </div>

        {/* Top-Right Live KPI Pill */}
        <div className="pointer-events-none absolute right-1 top-1 z-30 rounded-full border border-[#7DD3FC]/40 bg-[#070E2B]/80 px-3 py-1 text-[11px] font-bold text-white shadow-lg backdrop-blur-md">
          {activeMode.kpi}
        </div>

        {/* Preserve-3D Interactive Rig */}
        <div
          ref={rigRef}
          className="relative flex h-full w-full items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Holographic Floor Ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[250px] w-[250px] rounded-full sm:h-[300px] sm:w-[300px]"
            style={{
              transform: "translateY(82px) translateZ(-60px) rotateX(76deg)",
              background:
                "radial-gradient(circle, rgba(56,189,248,0.42) 0%, rgba(0,87,255,0.22) 45%, rgba(0,87,255,0) 74%)",
              boxShadow: "0 0 70px rgba(56,189,248,0.35)",
            }}
          />

          {/* Tilted Outer Orbital Ring 1 (CW) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[255px] w-[255px] sm:h-[305px] sm:w-[305px]"
            style={{
              transform: "translateZ(-16px) rotateX(68deg) rotateY(-14deg)",
              transformStyle: "preserve-3d",
            }}
          >
            <div className="animate-orbit-cw relative h-full w-full rounded-full border-2 border-[#7DD3FC]/55 shadow-[0_0_24px_rgba(56,189,248,0.35)]">
              <span className="absolute -top-1.5 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-white shadow-[0_0_16px_4px_#38BDF8]" />
              <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#38BDF8] shadow-[0_0_14px_3px_#38BDF8]" />
            </div>
          </div>

          {/* Tilted Inner Orbital Ring 2 (CCW) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[215px] w-[215px] sm:h-[260px] sm:w-[260px]"
            style={{
              transform: "translateZ(20px) rotateX(60deg) rotateY(22deg)",
              transformStyle: "preserve-3d",
            }}
          >
            <div className="animate-orbit-ccw relative h-full w-full rounded-full border border-dashed border-white/35">
              <span className="absolute left-0 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#BAE6FD] shadow-[0_0_12px_2px_#7DD3FC]" />
            </div>
          </div>

          {/* Floating Extruded 3D KE Symbol */}
          <div
            className="animate-hero-float relative flex flex-col items-center justify-center"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              className="relative h-[155px] w-[245px] sm:h-[188px] sm:w-[295px]"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* True Z-Depth Extrusion Layers */}
              {EXTRUSION_LAYERS.map((layer) => (
                <svg
                  key={layer.z}
                  viewBox="0 0 250 160"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  style={{
                    transform: `translateZ(${layer.z}px)`,
                    opacity: layer.opacity,
                  }}
                >
                  <g fill={layer.kFill}>
                    <polygon points="34,18 66,18 42,144 10,144" />
                    <polygon points="118,18 156,18 85,81 122,144 86,144 54,88 59,72" />
                  </g>
                  <g fill={layer.eFill}>
                    <polygon points="172,18 246,18 239,44 148,44" />
                    <polygon points="112,68 222,68 215,94 104,94" />
                    <polygon points="138,118 228,118 221,144 146,144" />
                  </g>
                </svg>
              ))}

              {/* Front Specular Chrome + Electric Cyan Face */}
              <svg
                viewBox="0 0 250 160"
                fill="none"
                role="img"
                aria-label="Emblema 3D KorElec KE"
                className="relative h-full w-full drop-shadow-[0_0_28px_rgba(56,189,248,0.6)]"
                style={{ transform: "translateZ(4px)" }}
              >
                <defs>
                  <linearGradient
                    id={kFaceId}
                    x1="15"
                    y1="16"
                    x2="135"
                    y2="146"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="55%" stopColor="#F0F7FF" />
                    <stop offset="100%" stopColor="#BFDBFE" />
                  </linearGradient>

                  <linearGradient
                    id={eFaceId}
                    x1="110"
                    y1="18"
                    x2="240"
                    y2="144"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#E0F2FE" />
                    <stop offset="45%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#00C8FF" />
                  </linearGradient>

                  <mask id={sheenMaskId}>
                    <rect width="250" height="160" fill="black" />
                    <g fill="white">
                      <polygon points="34,18 66,18 42,144 10,144" />
                      <polygon points="118,18 156,18 85,81 122,144 86,144 54,88 59,72" />
                      <polygon points="172,18 246,18 239,44 148,44" />
                      <polygon points="112,68 222,68 215,94 104,94" />
                      <polygon points="138,118 228,118 221,144 146,144" />
                    </g>
                  </mask>
                </defs>

                <g fill={`url(#${kFaceId})`}>
                  <polygon points="34,18 66,18 42,144 10,144" />
                  <polygon points="118,18 156,18 85,81 122,144 86,144 54,88 59,72" />
                </g>

                <g fill={`url(#${eFaceId})`}>
                  <polygon points="172,18 246,18 239,44 148,44" />
                  <polygon points="112,68 222,68 215,94 104,94" />
                  <polygon points="138,118 228,118 221,144 146,144" />
                </g>

                {/* Diagonal Specular Light Sweep */}
                <g mask={`url(#${sheenMaskId})`}>
                  <rect
                    x="0"
                    y="-20"
                    width="75"
                    height="200"
                    fill="rgba(255,255,255,0.65)"
                    className="animate-hero-sheen"
                  />
                </g>
              </svg>
            </div>

            {/* Floating Metallic Wordmark Badge */}
            <div
              className="mt-1.5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#070E2B]/80 px-4 py-1 shadow-[0_14px_30px_rgba(0,0,0,0.45)] backdrop-blur-md"
              style={{ transform: "translateZ(26px)" }}
            >
              <span className="font-[family-name:var(--font-jakarta)] text-lg font-extrabold italic tracking-[-0.04em] text-white sm:text-xl">
                KorElec.
              </span>
              <span className="h-3.5 w-[1px] bg-white/25" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#7DD3FC]">
                Lab +28 Años
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Integrated Dark-Glass 4-Mode Switcher + Live Hardware Readout */}
      <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-[#070D28]/80 p-3 text-white shadow-[0_24px_60px_-15px_rgba(0,0,0,0.5)] backdrop-blur-xl">
        {/* Mode Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Especialidades de taller KorElec"
          className="grid grid-cols-2 gap-1.5 rounded-xl bg-white/[0.06] p-1 sm:grid-cols-4"
        >
          {modes.map((mode, idx) => {
            const Icon = mode.icon;
            const isActive = idx === activeIdx;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  onSelect(idx);
                  onPauseChange(true);
                }}
                className={cn(
                  "relative flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[11px] font-bold transition-colors",
                  isActive
                    ? "text-white"
                    : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="hero-mode-pill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                    }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#0057FF] to-[#2823BC] shadow-md shadow-[#0057FF]/45"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5 shrink-0 text-[#7DD3FC]" />
                <span className="relative z-10 truncate">{mode.tab}</span>
              </button>
            );
          })}
        </div>

        {/* Live Mode Strip with Thumbnail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMode.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-[#050811] sm:h-16 sm:w-24">
                <Image
                  src={activeMode.image}
                  alt={activeMode.alt}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold tracking-tight text-white">
                  {activeMode.title}
                </p>
                <p className="mt-0.5 line-clamp-2 text-xs font-medium text-blue-100/85">
                  {activeMode.meta}
                </p>
              </div>
            </div>

            <Link
              href={activeMode.href}
              className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#0A1024] shadow-md transition-colors hover:bg-[#BAE6FD]"
            >
              <span>Ver servicio</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.3} />
            </Link>
          </motion.div>
        </AnimatePresence>

        {/* Synced Autoplay Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/15">
          {paused ? (
            <div className="h-full w-full bg-[#38BDF8]/85" />
          ) : (
            <motion.div
              key={`progress-${activeIdx}`}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{
                duration: autoplayMs / 1000,
                ease: "linear",
              }}
              className="h-full bg-gradient-to-r from-[#38BDF8] to-[#BAE6FD]"
            />
          )}
        </div>
      </div>
    </div>
  );
}
