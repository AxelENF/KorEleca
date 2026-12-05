import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Monitor, ShieldCheck, Tv } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { SellTvCalculator } from "@/components/SellTvCalculator";
import { SubpageHero } from "@/components/SubpageHero";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Compraventa de Pantallas Descompuestas y PCs Garantizadas",
  description:
    "Compramos tu Smart TV descompuesta o estrellada el mismo día en Tecamachalco. Venta de pantallas restauradas y PCs de escritorio probadas con garantía de 90 días.",
  alternates: { canonical: "/compraventa" },
};

export default function CompraventaPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Inicio", path: "/" },
    { name: "Compraventa", path: "/compraventa" },
  ]);

  return (
    <PageShell
      ctaTitle="¿Tienes una pantalla guardada que ya no usas?"
      ctaSubtitle="Mándanos foto de la etiqueta trasera por WhatsApp y te cotizamos compra o cambio hoy mismo."
      ctaWhatsapp="Hola KorElec., quiero vender o cambiar una pantalla descompuesta."
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <SubpageHero
        breadcrumb="Compraventa"
        badge="Compra Directa · Venta Garantizada"
        titleBold="Compramos tu TV descompuesta."
        titleLight="Vendemos equipos probados con garantía."
        description="Convierte en efectivo esa pantalla que no enciende o ya no usas, o llévate una Smart TV restaurada o PC de escritorio con garantía escrita de 90 días."
        ctaText="Cotizar Mi TV por WhatsApp"
        whatsappMessage="Hola KorElec., quiero vender una TV descompuesta."
      />

      <section className="bg-[#F4F7FC] py-16 text-[#0A1024] sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <SellTvCalculator />

          <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-slate-200 bg-white p-6 korelec-card-shadow sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Tilt3DCard className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F7FC] p-2">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#0A1024]">
                  <Image
                    src="/images/pillar-compraventa-3d.jpg"
                    alt="Smart TV 4K restaurada y PC de escritorio garantizadas en KorElec"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              </Tilt3DCard>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#0A1024] sm:text-3xl">
                Cómo funciona la compraventa{" "}
                <span className="text-[#2823BC]">en KorElec.</span>
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Tv className="mt-1 h-5 w-5 shrink-0 text-[#2823BC]" />
                  <div>
                    <strong className="text-sm font-bold text-[#0A1024]">
                      Compra de Smart TVs descompuestas ($300 – $900 MXN según modelo)
                    </strong>
                    <p className="mt-1 text-sm font-normal text-slate-600">
                      Adquirimos pantallas sin imagen, con falla de encendido o
                      estrelladas recientes para tarjetas. Pago inmediato en
                      mostrador tras revisión rápida.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-slate-200 pt-4">
                  <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#2823BC]" />
                  <div>
                    <strong className="text-sm font-bold text-[#0A1024]">
                      Pantallas restauradas con garantía escrita de 90 días
                    </strong>
                    <p className="mt-1 text-sm font-normal text-slate-600">
                      Cada equipo en venta pasa por cambio preventivo de tiras
                      LED o servicio de fuente y pruebas térmicas antes de salir.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-slate-200 pt-4">
                  <Monitor className="mt-1 h-5 w-5 shrink-0 text-[#2823BC]" />
                  <div>
                    <strong className="text-sm font-bold text-[#0A1024]">
                      PCs de escritorio para oficina, negocio o estudio
                    </strong>
                    <p className="mt-1 text-sm font-normal text-slate-600">
                      Equipos probados, con SSD nuevo y listos para trabajo o
                      punto de venta. (No compramos laptops descompuestas.)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-[#2823BC]/25 bg-[#F4F7FC] p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2823BC]" />
                  <p className="text-xs font-semibold text-[#0A1024]">
                    Envía foto frontal y de la etiqueta trasera por WhatsApp
                    para darte oferta hoy sin compromiso.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
