"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, MapPin, ShieldCheck } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function BentoHighlights() {
  const sectionRef = useRef<HTMLElement>(null);
  const expCounterRef = useRef<HTMLSpanElement>(null);
  const popCounterRef = useRef<HTMLSpanElement>(null);
  const daysCounterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".bento-card", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      if (expCounterRef.current) {
        const expObj = { val: 0 };
        gsap.to(expObj, {
          val: 28,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
          onUpdate: () => {
            if (expCounterRef.current) {
              expCounterRef.current.textContent = `+${Math.round(expObj.val)}`;
            }
          },
        });
      }

      if (popCounterRef.current) {
        const popObj = { val: 0 };
        gsap.to(popObj, {
          val: 431,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
          onUpdate: () => {
            if (popCounterRef.current) {
              popCounterRef.current.textContent = `+${Math.round(popObj.val)}k`;
            }
          },
        });
      }

      if (daysCounterRef.current) {
        const daysObj = { val: 0 };
        gsap.to(daysObj, {
          val: 90,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
          onUpdate: () => {
            if (daysCounterRef.current) {
              daysCounterRef.current.textContent = `30–${Math.round(daysObj.val)}`;
            }
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#f8fafc] py-16 text-[#040914] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-[#1d6cf5]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1d6cf5]" />
              Por qué elegir KorElec.
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.025em] text-[#040914] sm:text-5xl">
              Más de 28 años arreglando pantallas.
              <span className="block text-[#2823BC]">
                Con el orden y trato de hoy.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-slate-700">
            Combinamos el oficio de toda una vida reparando teles y sonido con
            un trato ordenado: recibo claro, fotos al ingreso y presupuesto por
            WhatsApp antes de gastar.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Card 1: KorElec Blue */}
          <div className="bento-card flex min-w-0 flex-col justify-between rounded-2xl bg-[#1d6cf5] p-7 text-white shadow-lg shadow-[#1d6cf5]/15 transition-transform duration-200 hover:-translate-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-white/10">
                <Cpu className="h-5 w-5 text-white" strokeWidth={1.75} />
              </div>
              <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-50">
                EXPERIENCIA REAL EN TALLER
              </span>
            </div>
            <div className="mt-8">
              <div className="text-5xl font-bold tracking-[-0.04em] text-white">
                <span ref={expCounterRef}>+28</span>{" "}
                <span className="text-2xl font-semibold text-blue-100">años</span>
              </div>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">
                Oficio de años: desde las teles de antes hasta las 4K de hoy.
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-blue-50">
                Más de 28 años de práctica real en taller y centros de servicio
                de marcas como Sony, Panasonic, Samsung y LG. Revisamos primero
                para reparar tiras LED, fuentes o tarjetas — y solo cambiamos
                placa cuando ya no tiene arreglo.
              </p>
            </div>
          </div>

          {/* Card 2: Deep Obsidian */}
          <div className="bento-card flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-[#040914] p-7 text-white transition-transform duration-200 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5">
                <MapPin className="h-5 w-5 text-[#38bdf8]" strokeWidth={1.75} />
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">
                Cobertura Regional
              </span>
            </div>
            <div className="mt-10">
              <div className="text-5xl font-bold tracking-[-0.04em] text-white">
                <span ref={popCounterRef}>+431k</span>
              </div>
              <p className="mt-2 text-base font-medium text-[#60a5fa]">
                Habitantes en 12 municipios de la región
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Ubicados frente al CIS en Tecamachalco, atendiendo con orientación
                previa por WhatsApp y recepción ordenada a Acatzingo,
                Tlacotepec, Quecholac, Palmar de Bravo, Huixcolotla,
                Yehualtepec, Los Reyes y municipios vecinos.
              </p>
            </div>
          </div>

          {/* Card 3: Pure White Surface */}
          <div className="bento-card flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 text-[#040914] transition-transform duration-200 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#1d6cf5]/20 bg-[#1d6cf5]/10">
                <ShieldCheck className="h-5 w-5 text-[#1d6cf5]" strokeWidth={1.75} />
              </span>
              <span className="rounded-full border border-slate-200 bg-[#f8fafc] px-3 py-1 text-xs font-semibold text-[#1d6cf5]">
                Folio + 3 Fotos
              </span>
            </div>
            <div className="mt-10">
              <div className="text-5xl font-bold tracking-[-0.04em] text-[#040914]">
                <span ref={daysCounterRef}>30–90</span>{" "}
                <span className="text-2xl font-semibold text-[#1d6cf5]">días</span>
              </div>
              <p className="mt-2 text-base font-semibold text-[#040914]">
                Garantía escrita y seguimiento real
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Te entregamos garantía por escrito sobre el trabajo realizado,
                fotos de cómo entró tu equipo, aviso por WhatsApp antes de
                arreglar y pago en efectivo, tarjeta o con factura.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
