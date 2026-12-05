"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Network,
  RefreshCw,
  Truck,
  Tv,
  Volume2,
} from "lucide-react";
import { SERVICES } from "@/lib/korelec-data";

gsap.registerPlugin(ScrollTrigger);

const SERVICE_ICONS = {
  pantallas: Tv,
  audio: Volume2,
  compraventa: RefreshCw,
  "atencion-regional": Truck,
  polizas: Building2,
  redes: Network,
} as const;

const PROCESS_STEPS = [
  { step: "01", label: "Recibo con 3 Fotos y Folio" },
  { step: "02", label: "Revisión Honesta en Taller" },
  { step: "03", label: "Autorización vía WhatsApp" },
  { step: "04", label: "Entrega Probada y Garantía" },
];

export function ServicesProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".service-row-item", {
        x: -18,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".services-list-wrap",
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="servicios"
      className="relative overflow-hidden border-y border-white/[0.1] bg-[#040914] py-20 text-white sm:py-28"
    >
      <div className="bg-arch-grid pointer-events-none absolute inset-0 opacity-55" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-7">
            <span className="inline-flex items-center gap-2 border border-white/[0.15] bg-[#081B4B]/70 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-blue-100">
              <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
              Lo Que Hacemos
            </span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-5xl">
              Del diagnóstico{" "}
              <span className="text-[#BAE6FD]">
                al equipo funcionando.
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-base font-normal leading-relaxed text-slate-300">
              Más de 28 años arreglando pantallas y equipos de sonido, ahora con
              recepción ordenada, compraventa garantizada y atención a negocios
              de toda la región.
            </p>

            <div className="services-list-wrap mt-10 divide-y divide-white/[0.12] border-y border-white/[0.12]">
              {SERVICES.map((service) => {
                const Icon =
                  SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ?? Tv;
                return (
                  <Link
                    key={service.id}
                    href={service.href}
                    className="service-row-item group flex items-start justify-between gap-4 py-5 transition-colors duration-200 hover:bg-white/[0.03] sm:px-3"
                  >
                    <div className="flex min-w-0 gap-4 sm:gap-5">
                      <div className="flex flex-col items-center gap-2 pt-1">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#081B4B]/60 text-[#38bdf8] transition-colors group-hover:border-[#1d6cf5] group-hover:bg-[#1d6cf5] group-hover:text-white">
                          <Icon className="h-5 w-5" strokeWidth={1.75} />
                        </span>
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                          <span className="font-mono text-xs font-semibold text-[#60a5fa]">
                            {service.index}
                          </span>
                          <h3 className="text-lg font-semibold tracking-tight text-white transition-colors group-hover:text-[#60a5fa] sm:text-xl">
                            {service.title}
                          </h3>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                            · {service.highlight}
                          </span>
                        </div>
                        <p className="mt-1.5 max-w-xl text-sm font-normal leading-relaxed text-slate-300">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-slate-300 transition-all duration-200 group-hover:border-[#1d6cf5] group-hover:bg-[#1d6cf5] group-hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-5">
            <div className="relative">
              <div className="relative aspect-[4/4.3] overflow-hidden rounded-2xl border border-white/[0.14] bg-[#081124]">
                <Image
                  src="/images/lab-microsoldering.jpg"
                  alt="Laboratorio de Microsoldadura y Diagnóstico Electrónico KorElec"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(4,9,20,0.12) 0%, rgba(4,9,20,0.88) 100%)",
                  }}
                />
                <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-[#081B4B]/90 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-blue-100 backdrop-blur-md">
                  +28 Años de Experiencia Real
                </div>
              </div>

              <div className="relative z-10 -mt-20 ml-auto mr-0 w-[92%] rounded-2xl border border-white/20 bg-[#1d6cf5] p-6 text-white shadow-2xl sm:w-[88%]">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-100">
                  • NUESTRO PROCESO
                </span>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">
                  Transparencia total en cada equipo que ingresa.
                </h3>

                <div className="mt-4 space-y-2.5 border-t border-white/25 pt-4">
                  {PROCESS_STEPS.map((item) => (
                    <div
                      key={item.step}
                      className="flex items-center gap-3 text-sm font-medium text-white"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#bae6fd]"
                        strokeWidth={2}
                      />
                      <span className="font-mono text-xs text-blue-100">
                        {item.step}
                      </span>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
