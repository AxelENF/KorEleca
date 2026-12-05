"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2, RefreshCw, Tv, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";

const ORBITAL_NODES = [
  {
    id: "pantallas",
    href: "/servicios#pantallas",
    title: "Pantallas 4K y LED",
    sub: "Tiras LED · Fuente · Main",
    icon: Tv,
  },
  {
    id: "audio",
    href: "/servicios#audio",
    title: "Audio Profesional",
    sub: "Bafles · Amplis · Consolas",
    icon: Volume2,
  },
  {
    id: "compraventa",
    href: "/servicios#compraventa",
    title: "Compraventa",
    sub: "Compra TV · Venta 90d",
    icon: RefreshCw,
  },
  {
    id: "redes",
    href: "/servicios#redes",
    title: "Empresas y Redes",
    sub: "Pólizas B2B · WiFi · Factura",
    icon: Building2,
  },
] as const;

export function OrbitalHubDiagram() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="relative mx-auto w-full max-w-[520px] select-none py-4">
      <div className="relative rounded-3xl border border-slate-200 bg-[#F4F7FC] p-5 korelec-card-shadow sm:p-7">
        {/* Animated SVG circuit lines on light slate background */}
        <svg
          viewBox="0 0 400 260"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
        >
          <path
            d="M 95 62 L 200 130 M 305 62 L 200 130 M 95 198 L 200 130 M 305 198 L 200 130"
            stroke="rgba(40,35,188,0.28)"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          <circle
            cx="200"
            cy="130"
            r="68"
            stroke="rgba(40,35,188,0.22)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
        </svg>

        <div className="relative z-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-5">
          {ORBITAL_NODES.slice(0, 2).map((node) => {
            const Icon = node.icon;
            const isHot = hovered === node.id;
            return (
              <Link
                key={node.id}
                href={node.href}
                onMouseEnter={() => setHovered(node.id)}
                onMouseLeave={() => setHovered(null)}
                className={cn(
                  "group flex items-start gap-3 rounded-2xl border bg-white p-4 shadow-sm transition-all duration-200",
                  isHot
                    ? "-translate-y-0.5 border-[#2823BC] shadow-lg shadow-[#2823BC]/15"
                    : "border-slate-200 hover:border-[#2823BC]"
                )}
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2823BC]/10 text-[#2823BC] transition-colors group-hover:bg-[#2823BC] group-hover:text-white">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[#0A1024]">
                    {node.title}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-slate-500">
                    {node.sub}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Central Deep Indigo Core */}
        <div className="relative z-10 my-4 flex justify-center sm:my-5">
          <div className="animate-pulse-ring flex flex-col items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-[#302C9B] to-[#2823BC] px-7 py-4 text-center shadow-[0_18px_40px_rgba(40,35,188,0.35)]">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#BAE6FD]">
              TALLER KORELEC.
            </span>
            <span className="mt-0.5 font-[family-name:var(--font-jakarta)] text-base font-extrabold tracking-tight text-white">
              +28 años en banco
            </span>
            <span className="text-[11px] font-medium text-blue-100">
              Folio + 3 fotos · Garantía escrita
            </span>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-5">
          {ORBITAL_NODES.slice(2, 4).map((node) => {
            const Icon = node.icon;
            const isHot = hovered === node.id;
            return (
              <Link
                key={node.id}
                href={node.href}
                onMouseEnter={() => setHovered(node.id)}
                onMouseLeave={() => setHovered(null)}
                className={cn(
                  "group flex items-start gap-3 rounded-2xl border bg-white p-4 shadow-sm transition-all duration-200",
                  isHot
                    ? "-translate-y-0.5 border-[#2823BC] shadow-lg shadow-[#2823BC]/15"
                    : "border-slate-200 hover:border-[#2823BC]"
                )}
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2823BC]/10 text-[#2823BC] transition-colors group-hover:bg-[#2823BC] group-hover:text-white">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[#0A1024]">
                    {node.title}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-slate-500">
                    {node.sub}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
