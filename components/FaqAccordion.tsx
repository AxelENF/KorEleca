"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { buildWhatsAppUrl, FAQS } from "@/lib/korelec-data";

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-white py-20 text-[#0A1024] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-5">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#2823BC]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2823BC]" />
              Preguntas Frecuentes
            </span>

            <h2 className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0A1024] sm:text-4xl lg:text-[44px]">
              Respuestas claras{" "}
              <span className="text-[#2823BC]">
                antes de venir.
              </span>
            </h2>

            <p className="mt-4 text-[15px] font-medium leading-relaxed text-slate-600">
              ¿Tienes duda sobre la revisión, tiempos de entrega o si conviene
              traer tu equipo desde otro municipio? Escríbenos directo y te
              orientamos al momento.
            </p>

            <div className="mt-7">
              <a
                href={buildWhatsAppUrl(
                  "Hola KorElec., tengo una duda antes de llevar mi equipo."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#2823BC] py-2.5 pl-5 pr-2.5 text-sm font-semibold text-white shadow-lg shadow-[#2823BC]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#302C9B]"
              >
                <span>Preguntar por WhatsApp</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#2823BC] transition-transform duration-200 group-hover:rotate-12">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </span>
              </a>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F7FC] transition-colors hover:border-[#2823BC]/50"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-bold tracking-tight text-[#0A1024]">
                      {faq.question}
                    </span>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#2823BC]">
                      {isOpen ? (
                        <Minus className="h-4 w-4" strokeWidth={2} />
                      ) : (
                        <Plus className="h-4 w-4" strokeWidth={2} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-slate-200 bg-white px-6 pb-5 pt-4 text-[15px] font-normal leading-relaxed text-slate-700">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
