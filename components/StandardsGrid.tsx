"use client";

import { motion } from "framer-motion";
import { Camera, Clock, CreditCard, FileCheck2 } from "lucide-react";
import Link from "next/link";
import { STANDARDS } from "@/lib/korelec-data";

const STANDARD_ICONS = [Camera, FileCheck2, Clock, CreditCard];

export function StandardsGrid() {
  return (
    <section
      id="estandares"
      className="border-b border-slate-200 bg-white py-20 text-[#040914] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <span className="inline-flex items-center gap-2 border border-slate-200 bg-[#f8fafc] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1d6cf5]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1d6cf5]" />
              Estándares de Servicio
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.025em] text-[#040914] sm:text-5xl">
              Cuatro reglas{" "}
              <span className="text-[#2823BC]">
                que protegen tu equipo.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] font-medium leading-relaxed text-slate-700">
              Operamos con recepción independiente del laboratorio técnico, orden
              por escrito y seguimiento directo para que nunca quedes a la deriva.
            </p>
            <Link
              href="/garantias-y-politicas"
              className="mt-2 inline-block text-xs font-semibold text-[#1d6cf5] hover:underline"
            >
              Consultar todas las políticas y garantías →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STANDARDS.map((item, idx) => {
            const Icon = STANDARD_ICONS[idx] ?? FileCheck2;
            return (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#1d6cf5]/50 hover:bg-[#f8fafc]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-semibold tracking-tight text-[#1d6cf5]">
                    {item.index}
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-[#f8fafc] text-[#1d6cf5] transition-colors group-hover:bg-[#1d6cf5] group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                </div>
                <div className="mt-9">
                  <h3 className="text-xl font-extrabold tracking-tight text-[#040914]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm font-normal leading-relaxed text-slate-700">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
