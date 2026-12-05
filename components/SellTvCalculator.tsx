"use client";

import { useState } from "react";
import { ArrowUpRight, DollarSign } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/korelec-data";

const INCHES = ['32"', '40" – 43"', '50" – 55"', '58" – 65"', '70"+', "Otra medida (escribir...)"];
const STATES = [
  "No da imagen pero se escucha (display sano)",
  "No enciende / parpadea foco rojo",
  "Display estrellado / golpeado reciente",
  "Quiero tomarla a cuenta por otra TV",
  "Otra falla (escribir...)",
];

export function SellTvCalculator() {
  const [brand, setBrand] = useState("Samsung / LG / Hisense");
  const [size, setSize] = useState(INCHES[2]);
  const [customSize, setCustomSize] = useState("");
  const [condition, setCondition] = useState(STATES[0]);
  const [customCondition, setCustomCondition] = useState("");

  const resolvedSize =
    size === "Otra medida (escribir...)" ? customSize.trim() || "Otra medida" : size;
  const resolvedCondition =
    condition === "Otra falla (escribir...)"
      ? customCondition.trim() || "Por confirmar en chat"
      : condition;

  const msg = `Hola KorElec., quiero cotizar venta/cambio de mi TV:\n• Marca/Modelo: ${brand}\n• Tamaño: ${resolvedSize}\n• Condición: ${resolvedCondition}`;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 korelec-card-shadow sm:p-8">
      <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#2823BC]/10 text-[#2823BC]">
          <DollarSign className="h-5 w-5" strokeWidth={2} />
        </span>
        <div>
          <h3 className="text-lg font-bold text-[#0A1024]">
            Cotizador Express: Vende tu TV Descompuesta
          </h3>
          <p className="text-xs font-medium text-slate-600">
            Envía los datos básicos y recibe oferta directa el mismo día.
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-12">
        <div className="md:col-span-4">
          <label
            htmlFor="tv-brand"
            className="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            Marca y modelo aproximado
          </label>
          <input
            id="tv-brand"
            type="text"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-[#F4F7FC] px-3.5 py-2.5 text-sm font-medium text-[#0A1024] outline-none focus:border-[#2823BC]"
          />
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="tv-size"
            className="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            Pulgadas
          </label>
          <select
            id="tv-size"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-[#F4F7FC] px-3.5 py-2.5 text-sm font-medium text-[#0A1024] outline-none focus:border-[#2823BC]"
          >
            {INCHES.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
          {size === "Otra medida (escribir...)" && (
            <input
              type="text"
              value={customSize}
              onChange={(e) => setCustomSize(e.target.value)}
              placeholder='Ej. 24" o 75"'
              className="mt-2 w-full rounded-xl border border-[#2823BC]/50 bg-white px-3.5 py-2 text-sm text-[#0A1024] outline-none focus:border-[#2823BC]"
            />
          )}
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="tv-cond"
            className="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            Condición actual
          </label>
          <select
            id="tv-cond"
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-[#F4F7FC] px-3.5 py-2.5 text-sm font-medium text-[#0A1024] outline-none focus:border-[#2823BC]"
          >
            {STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {condition === "Otra falla (escribir...)" && (
            <input
              type="text"
              value={customCondition}
              onChange={(e) => setCustomCondition(e.target.value)}
              placeholder="Describe brevemente la falla..."
              className="mt-2 w-full rounded-xl border border-[#2823BC]/50 bg-white px-3.5 py-2 text-sm text-[#0A1024] outline-none focus:border-[#2823BC]"
            />
          )}
        </div>

        <div className="flex items-start pt-0 md:col-span-2 md:pt-6">
          <a
            href={buildWhatsAppUrl(msg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#2823BC] px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#2823BC]/25 transition-colors hover:bg-[#302C9B]"
          >
            <span>Cotizar</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
