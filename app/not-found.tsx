import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Compass,
  MapPin,
  RefreshCw,
  Wrench,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { buildWhatsAppUrl } from "@/lib/korelec-data";

export default function NotFoundPage() {
  return (
    <PageShell
      ctaTitle="¿Buscabas cotizar una pantalla o equipo?"
      ctaSubtitle="Escríbenos directo por WhatsApp y te respondemos desde recepción frente al CIS en Tecamachalco."
      ctaWhatsapp="Hola KorElec., entré a su página web y necesito información de servicio."
    >
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F7FC] to-white py-20 text-[#0A1024] sm:py-28">
        <div className="bg-light-grid pointer-events-none absolute inset-0 opacity-80" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#2823BC]/25 bg-white px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2823BC]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2823BC]" />
            Error 404 · Ruta no encontrada
          </div>

          <p className="mt-6 font-mono text-6xl font-bold tracking-tight text-[#2823BC] sm:text-8xl">
            404
          </p>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.025em] sm:text-5xl">
            <span className="text-[#0A1024]">Esta sección cambió </span>
            <span className="text-[#2823BC]">o no existe.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-base font-medium leading-relaxed text-slate-600">
            Puedes volver al inicio o ir directo a nuestros catálogos de
            reparación, compraventa de pantallas o cobertura regional en 12
            municipios de Puebla.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#2823BC] px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-[#2823BC]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#302C9B]"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver al Inicio
            </Link>

            <a
              href={buildWhatsAppUrl(
                "Hola KorElec., busco información sobre sus servicios en Tecamachalco."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0A1024] transition-all duration-200 hover:border-[#2823BC] hover:text-[#2823BC]"
            >
              <span>Cotizar por WhatsApp</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-12" />
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <Link
              href="/servicios"
              className="rounded-2xl border border-slate-200 bg-white p-5 korelec-card-shadow transition-colors hover:border-[#2823BC]"
            >
              <Wrench className="h-5 w-5 text-[#2823BC]" />
              <div className="mt-3 text-sm font-bold text-[#0A1024]">
                Catálogo de Servicios
              </div>
              <p className="mt-1 text-xs font-medium text-slate-600">
                Smart TV, audio pro, redes y pólizas B2B.
              </p>
            </Link>

            <Link
              href="/compraventa"
              className="rounded-2xl border border-slate-200 bg-white p-5 korelec-card-shadow transition-colors hover:border-[#2823BC]"
            >
              <RefreshCw className="h-5 w-5 text-[#2823BC]" />
              <div className="mt-3 text-sm font-bold text-[#0A1024]">
                Compraventa de TVs
              </div>
              <p className="mt-1 text-xs font-medium text-slate-600">
                Compramos tu TV dañada o llévate una garantizada.
              </p>
            </Link>

            <Link
              href="/cobertura"
              className="rounded-2xl border border-slate-200 bg-white p-5 korelec-card-shadow transition-colors hover:border-[#2823BC]"
            >
              <MapPin className="h-5 w-5 text-[#2823BC]" />
              <div className="mt-3 text-sm font-bold text-[#0A1024]">
                Cobertura 12 Municipios
              </div>
              <p className="mt-1 text-xs font-medium text-slate-600">
                Pre-orientación por WhatsApp y recepción frente al CIS.
              </p>
            </Link>
          </div>

          <div className="mt-8 inline-flex items-center gap-2 text-xs text-slate-500">
            <Compass className="h-4 w-4 text-[#2823BC]" />
            <span>Taller frente al CIS, Av. 7 Oriente, Tecamachalco.</span>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
