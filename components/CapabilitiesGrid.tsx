import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, RefreshCw, Tv, Volume2 } from "lucide-react";
import { Tilt3DCard } from "@/components/Tilt3DCard";

const CAPABILITIES = [
  {
    index: "01",
    tag: "PANTALLAS SMART TV · 4K · LED",
    title: "Cambio de Tiras LED, Fuentes y Tarjetas",
    description:
      "Medimos antes de gastar: reparamos backlight LED, fuentes conmutadas o tarjeta Main cuando tiene arreglo.",
    image: "/images/pillar-smart-tv-3d.jpg",
    alt: "Smart TV 4K abierta sobre banco con tiras LED y multímetro en KorElec",
    href: "/servicios#pantallas",
    icon: Tv,
  },
  {
    index: "02",
    tag: "AUDIO DOMÉSTICO Y DE POTENCIA",
    title: "Amplificadores, Consolas y Bafles Activos",
    description:
      "Mantenimiento real para equipo de sonideros, salones, iglesias y músicos sin fallas en evento.",
    image: "/images/pillar-pro-audio-3d.jpg",
    alt: "Amplificador de rack, consola y bafle activo con luz azul KorElec",
    href: "/servicios#audio",
    icon: Volume2,
  },
  {
    index: "03",
    tag: "COMPRAVENTA GARANTIZADA",
    title: "Compramos tu TV y Vendemos Equipos Listos",
    description:
      "Cotizamos tu pantalla descompuesta hoy mismo o te llevas una TV restaurada o PC con 90 días de garantía.",
    image: "/images/pillar-compraventa-3d.jpg",
    alt: "Smart TV 4K restaurada y PC de escritorio sobre escritorio oscuro",
    href: "/compraventa",
    icon: RefreshCw,
  },
  {
    index: "04",
    tag: "EMPRESAS, HOTELES Y REDES",
    title: "Pólizas B2B y Cableado Certificado",
    description:
      "Mantenimiento programado de pantallas, proyectores y WiFi comercial con terminal y factura RFC.",
    image: "/images/pillar-b2b-redes-3d.jpg",
    alt: "Gabinete de red ordenado con cables azules y punto de acceso WiFi",
    href: "/polizas-empresas",
    icon: Building2,
  },
] as const;

export function CapabilitiesGrid() {
  return (
    <section
      id="especialidades"
      className="relative overflow-hidden border-b border-slate-200 bg-[#F4F7FC] py-20 text-[#0A1024] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#2823BC]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2823BC]" />
              Qué Hacemos en KorElec.
            </span>
            <h2 className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0A1024] sm:text-4xl lg:text-[44px]">
              Cuatro áreas claras{" "}
              <span className="text-[#2823BC]">
                con respaldo real.
              </span>
            </h2>
          </div>

          <Link
            href="/servicios"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-[#0A1024] shadow-sm transition-colors hover:border-[#2823BC] hover:bg-[#2823BC] hover:text-white"
          >
            <span>Explorar catálogo completo</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <Tilt3DCard
                key={cap.index}
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white korelec-card-shadow transition-colors hover:border-[#2823BC]"
              >
                <Link href={cap.href} className="block p-4 sm:p-5">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#0A1024]">
                    <Image
                      src={cap.image}
                      alt={cap.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 48vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0A1024]/85 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#7DD3FC] backdrop-blur-md">
                      <Icon className="h-3.5 w-3.5" />
                      {cap.index} · {cap.tag}
                    </span>
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-4 px-1">
                    <div>
                      <h3 className="text-xl font-extrabold tracking-tight text-[#0A1024] transition-colors group-hover:text-[#2823BC]">
                        {cap.title}
                      </h3>
                      <p className="mt-1.5 text-[15px] font-normal leading-relaxed text-slate-600">
                        {cap.description}
                      </p>
                    </div>
                    <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-[#F4F7FC] text-[#0A1024] transition-colors group-hover:border-[#2823BC] group-hover:bg-[#2823BC] group-hover:text-white">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
