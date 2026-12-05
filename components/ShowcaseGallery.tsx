"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Building2, RefreshCw, Tv, Volume2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const SHOWCASE_ITEMS = [
  {
    index: "01",
    category: "Pantallas Smart TV · 4K · LED",
    title: "Cambio Completo de Tiras LED y Tarjetas",
    description:
      "Restauración de retroiluminación LED, fuentes conmutadas y tarjetas Main en banco especializado con pruebas antes de entregar.",
    image: "/images/smart-tv-4k-repair.jpg",
    alt: "Banco técnico de reparación de tiras LED en Smart TV en KorElec",
    href: "/servicios#pantallas",
    icon: Tv,
  },
  {
    index: "02",
    category: "Audio Profesional & Sonido",
    title: "Amplificadores, Consolas y Bafles Activos",
    description:
      "Servicio preventivo y correctivo para equipo de trabajo de sonideros, salones de eventos, iglesias y músicos de la región.",
    image: "/images/pro-audio-amp.jpg",
    alt: "Reparación de bocinas activas, mezcladora y amplificador profesional",
    href: "/servicios#audio",
    icon: Volume2,
  },
  {
    index: "03",
    category: "Compraventa Garantizada",
    title: "Pantallas y PCs de Escritorio Listas",
    description:
      "Compramos tu Smart TV descompuesta el mismo día y vendemos pantallas restauradas y PCs de escritorio con garantía escrita.",
    image: "/images/pillar-compraventa-3d.jpg",
    alt: "Smart TV 4K restaurada y PC de escritorio garantizadas en KorElec",
    href: "/compraventa",
    icon: RefreshCw,
  },
  {
    index: "04",
    category: "Empresas, Hoteles y Escuelas",
    title: "Pólizas B2B y Redes Certificadas",
    description:
      "Mantenimiento programado de pantallas, proyectores y cableado estructurado certificado con facturación fiscal y terminal.",
    image: "/images/pillar-b2b-redes-3d.jpg",
    alt: "Gabinete de red estructurado Cat6 y punto de acceso WiFi empresarial",
    href: "/polizas-empresas",
    icon: Building2,
  },
];

export function ShowcaseGallery() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const imgs = gsap.utils.toArray<HTMLElement>(".showcase-parallax-img");
      imgs.forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.08 },
          {
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: img,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-b border-slate-200 bg-white py-20 text-[#040914] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 border border-slate-200 bg-[#f8fafc] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1d6cf5]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1d6cf5]" />
              Trabajo Bien Hecho
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.025em] text-[#040914] sm:text-5xl">
              Experiencia real en taller,{" "}
              <span className="text-[#2823BC]">
                trato claro y garantía.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-[15px] font-medium leading-relaxed text-slate-700">
            Revisamos tu equipo con calma, te explicamos qué falla tiene sin
            rodeos antes de cobrar y te lo entregamos probado y funcionando.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {SHOWCASE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.index}
                href={item.href}
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#f8fafc] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#1d6cf5]/50 hover:shadow-xl sm:p-5"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-900">
                  <div className="showcase-parallax-img relative h-full w-full">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 48vw"
                      className="object-cover transition-opacity duration-300 group-hover:opacity-95"
                    />
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-3">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#1d6cf5]/10 text-[#1d6cf5]">
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <span className="font-mono text-sm font-semibold text-[#1d6cf5]">
                    {item.index}
                  </span>
                  <span className="h-[1px] flex-1 bg-slate-300" />
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-slate-600">
                    {item.category}
                  </span>
                </div>

                <div className="mt-3 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-[#040914] transition-colors group-hover:text-[#1d6cf5] sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm font-normal leading-relaxed text-slate-700">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white text-[#040914] transition-all duration-200 group-hover:border-[#1d6cf5] group-hover:bg-[#1d6cf5] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
