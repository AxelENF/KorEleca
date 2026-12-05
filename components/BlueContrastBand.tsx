import Link from "next/link";
import { ArrowUpRight, CheckCircle2, XCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/korelec-data";

const SECTORS =
  "SMART TV 4K · SONIDEROS · HOTELES · ESCUELAS · COMERCIOS · HOGARES · 12 MUNICIPIOS ·";

export function BlueContrastBand() {
  return (
    <section className="relative overflow-hidden border-b border-white/15 bg-gradient-to-br from-[#302C9B] via-[#2823BC] to-[#1D198A] py-16 text-white sm:py-24">
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-30" />

      {/* Crisp Solid White Marquee Strip on Indigo-Blue for Maximum Contrast (Punto #1) */}
      <div className="relative z-10 overflow-hidden border-y border-white/25 bg-white py-3.5 text-[#2823BC] shadow-md">
        <div className="animate-ticker whitespace-nowrap font-[family-name:var(--font-jakarta)] text-base font-extrabold tracking-[0.14em] sm:text-xl">
          <span className="pr-8">{SECTORS}</span>
          <span className="pr-8">{SECTORS}</span>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#BAE6FD]">
              Por Qué Cambia el Resultado
            </span>
            <h2 className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl lg:text-[44px]">
              +28 años de oficio{" "}
              <span className="text-[#BAE6FD]">
                con el orden que nunca te dan.
              </span>
            </h2>
          </div>

          <a
            href={buildWhatsAppUrl(
              "Hola KorElec., quiero cotizar una revisión con ustedes frente al CIS."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#2823BC] shadow-xl transition-transform hover:-translate-y-0.5"
          >
            <span>Cotizar con orden ahora</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
          </a>
        </div>

        {/* High Contrast Comparison Cards (Punto #4) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Card: Solid Dark Obsidian Charcoal against #2823BC */}
          <div className="rounded-3xl border border-rose-400/35 bg-[#0A1024] p-7 text-white shadow-2xl sm:p-8">
            <span className="inline-block rounded-full border border-rose-400/40 bg-rose-500/20 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-rose-200">
              Taller improvisado común
            </span>
            <h3 className="mt-4 text-xl font-extrabold text-white">
              Sin recibo, adivinando fallas y semanas esperando
            </h3>
            <ul className="mt-5 space-y-3 text-sm font-medium text-slate-100">
              <li className="flex items-start gap-2.5">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>Cambian piezas a ciegas o ponen parches de 1 solo foco LED</span>
              </li>
              <li className="flex items-start gap-2.5">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>Te dan largas cada semana sin fecha real ni comprobante</span>
              </li>
              <li className="flex items-start gap-2.5">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>Cobran de más al final o pierdes tu equipo sin garantía escrita</span>
              </li>
            </ul>
          </div>

          {/* Right Card: Crisp Solid Pure White Card with #2823BC accents */}
          <div className="rounded-3xl border border-white bg-white p-7 text-[#0A1024] shadow-2xl sm:p-8">
            <span className="inline-block rounded-full bg-[#2823BC] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
              Estándar KorElec. · Frente al CIS
            </span>
            <h3 className="mt-4 text-xl font-bold text-[#0A1024]">
              Oficio de años + folio digital y garantía por escrito
            </h3>
            <ul className="mt-5 space-y-3 text-sm font-normal text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2823BC]" />
                <span>
                  <strong className="font-bold text-[#0A1024]">3 fotografías + folio</strong> al ingresar tu equipo en recepción
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2823BC]" />
                <span>
                  <strong className="font-bold text-[#0A1024]">Presupuesto por WhatsApp</strong> antes de tocar cualquier refacción
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2823BC]" />
                <span>
                  <strong className="font-bold text-[#0A1024]">Garantía escrita de 30 a 90 días</strong>, terminal y factura RFC
                </span>
              </li>
            </ul>
            <div className="mt-6 border-t border-slate-200 pt-4">
              <Link
                href="/garantias-y-politicas"
                className="text-xs font-bold text-[#2823BC] hover:underline"
              >
                Conoce nuestras 6 reglas claras de servicio →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
