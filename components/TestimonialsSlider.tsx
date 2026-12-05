"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin, ShieldCheck } from "lucide-react";
import { TESTIMONIALS } from "@/lib/korelec-data";
import { cn } from "@/lib/utils";

export function TestimonialsSlider() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const prev = () =>
    setIdx((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIdx((c) => (c + 1) % TESTIMONIALS.length);

  // Smooth Autoplay paused on hover/touch + respects reduced motion (Punto #7)
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setIdx((c) => (c + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = TESTIMONIALS[idx];

  return (
    <section
      id="resenas"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="border-b border-slate-200 bg-white py-20 text-[#0A1024] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Verifiable Metrics Bar */}
        <div className="mb-12 grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-[#F4F7FC] p-5 sm:grid-cols-3 sm:p-6">
          <div className="flex items-center gap-3.5">
            <span className="font-mono text-3xl font-extrabold text-[#2823BC] sm:text-4xl">
              +28
            </span>
            <div className="text-xs font-medium leading-snug text-slate-600">
              <strong className="block text-sm font-bold text-[#0A1024]">
                Años de oficio real
              </strong>
              Desde CRT hasta Smart TV 4K y audio pro
            </div>
          </div>
          <div className="flex items-center gap-3.5 border-slate-200 sm:border-l sm:pl-6">
            <span className="font-mono text-3xl font-extrabold text-[#2823BC] sm:text-4xl">
              12
            </span>
            <div className="text-xs font-medium leading-snug text-slate-600">
              <strong className="block text-sm font-bold text-[#0A1024]">
                Municipios atendidos
              </strong>
              +431k habitantes en nuestra región de Puebla
            </div>
          </div>
          <div className="flex items-center gap-3.5 border-slate-200 sm:border-l sm:pl-6">
            <span className="font-mono text-3xl font-extrabold text-[#2823BC] sm:text-4xl">
              90d
            </span>
            <div className="text-xs font-medium leading-snug text-slate-600">
              <strong className="block text-sm font-bold text-[#0A1024]">
                Garantía por escrito
              </strong>
              Recibo con folio y 3 fotos al ingreso
            </div>
          </div>
        </div>

        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#2823BC]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Experiencias en la Región · Desliza
            </span>
            <h2 className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0A1024] sm:text-4xl lg:text-[44px]">
              Confianza que{" "}
              <span className="text-[#2823BC]">se comprueba.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Testimonio anterior"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-[#F4F7FC] text-[#0A1024] transition-colors hover:border-[#2823BC] hover:bg-[#2823BC] hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Siguiente testimonio"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-[#F4F7FC] text-[#0A1024] transition-colors hover:border-[#2823BC] hover:bg-[#2823BC] hover:text-white"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-[#F4F7FC] p-7 korelec-card-shadow sm:p-12">
          <div className="relative z-10 min-h-[190px] cursor-grab touch-pan-y select-none active:cursor-grabbing">
            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragStart={() => setPaused(true)}
                onDragEnd={(_, info) => {
                  if (info.offset.x > 55) prev();
                  else if (info.offset.x < -55) next();
                }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.28 }}
              >
                <span className="inline-flex rounded-full bg-[#2823BC] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                  {current.serviceTag}
                </span>

                <blockquote className="mt-5 max-w-4xl text-xl font-semibold leading-[1.45] tracking-[-0.015em] text-[#0A1024] sm:text-2xl">
                  “{current.quote}”
                </blockquote>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                  <div>
                    <div className="text-base font-bold text-[#0A1024]">
                      {current.author}
                    </div>
                    <div className="text-xs text-slate-600">{current.role}</div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0A1024]">
                    <MapPin className="h-3.5 w-3.5 text-[#2823BC]" strokeWidth={1.75} />
                    <span>{current.municipality}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive Dots + Autoplay Indicator */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.author}
                type="button"
                onClick={() => setIdx(i)}
                aria-label={`Ver testimonio de ${t.author}`}
                className={cn(
                  "h-2 rounded-full transition-all",
                  i === idx
                    ? "w-7 bg-[#2823BC]"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
