import Link from "next/link";
import { ArrowUpRight, Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { KorelecLogo } from "@/components/KorelecLogo";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/korelec-data";

export function LocationCtaFooter() {
  const mapEmbedUrl = `https://www.google.com/maps?q=${SITE_CONFIG.coordinates.lat},${SITE_CONFIG.coordinates.lng}&z=17&output=embed`;

  return (
    <>
      {/* Ubicación frente al CIS sobre superficie clara (#F4F7FC) */}
      <section
        id="ubicacion"
        className="relative overflow-hidden border-t border-slate-200 bg-[#F4F7FC] py-20 text-[#0A1024] sm:py-24"
      >
        <div className="bg-light-grid pointer-events-none absolute inset-0 opacity-75" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#2823BC]/20 bg-white px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2823BC]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2823BC]" />
                Ubicación y Contacto Directo
              </span>

              <h2 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0A1024] sm:text-4xl lg:text-[44px]">
                Frente al CIS{" "}
                <span className="text-[#2823BC]">
                  en Tecamachalco.
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-slate-600">
                Visítanos directamente en mostrador o mándanos mensaje por
                WhatsApp antes de salir si vienes de algún municipio vecino.
              </p>

              <div className="mt-7 space-y-3.5 rounded-2xl border border-slate-200 bg-white p-6 korelec-card-shadow">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#2823BC]"
                    strokeWidth={1.75}
                  />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#2823BC]">
                      Dirección
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-[#0A1024]">
                      {SITE_CONFIG.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-slate-200 pt-3.5">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#2823BC]"
                    strokeWidth={1.75}
                  />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#2823BC]">
                      Horario de Atención
                    </div>
                    {SITE_CONFIG.hours.map((h) => (
                      <p key={h} className="mt-0.5 text-sm text-slate-700">
                        {h}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-slate-200 pt-3.5">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#2823BC]"
                    strokeWidth={1.75}
                  />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#2823BC]">
                      WhatsApp Business Directo
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-slate-800">
                      {SITE_CONFIG.displayPhone}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <a
                  href={buildWhatsAppUrl(
                    "Hola KorElec., voy hacia el taller o quiero agendar atención."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#2823BC] py-2 pl-5 pr-2 text-sm font-semibold text-white shadow-xl shadow-[#2823BC]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#302C9B]"
                >
                  <span>Escribir por WhatsApp</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#2823BC] transition-transform duration-200 group-hover:rotate-12">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                  </span>
                </a>

                <a
                  href={SITE_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0A1024] transition-colors hover:border-[#2823BC] hover:text-[#2823BC]"
                >
                  <span>Abrir en Google Maps</span>
                  <ExternalLink className="h-4 w-4 text-[#2823BC]" strokeWidth={1.75} />
                </a>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 korelec-card-shadow">
                <iframe
                  title="Ubicación KorElec Tecamachalco frente al CIS"
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[360px] w-full rounded-xl border-0 sm:h-[420px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep KorElec Indigo-Blue Footer (#302C9B -> #211D9A) — Clean, General, ZERO giant watermark, ZERO crawler links */}
      <footer className="overflow-hidden border-t border-white/15 bg-gradient-to-b from-[#302C9B] via-[#2823BC] to-[#1D198A] pt-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <KorelecLogo size="lg" variant="onBlue" />
              <p className="mt-4 max-w-sm text-sm font-normal leading-relaxed text-blue-100/95">
                {SITE_CONFIG.tagline}. Más de 28 años de experiencia práctica en
                Tecamachalco y la región.
              </p>

              <div className="mt-5 space-y-1.5 text-sm font-medium text-white">
                <div>{SITE_CONFIG.displayPhone}</div>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-block text-[#BAE6FD] underline decoration-white/30 underline-offset-4 hover:text-white"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>

              {(SITE_CONFIG.socialProfiles.facebook ||
                SITE_CONFIG.socialProfiles.instagram ||
                SITE_CONFIG.socialProfiles.tiktok ||
                SITE_CONFIG.socialProfiles.youtube) && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    { label: "Facebook", url: SITE_CONFIG.socialProfiles.facebook },
                    { label: "Instagram", url: SITE_CONFIG.socialProfiles.instagram },
                    { label: "TikTok", url: SITE_CONFIG.socialProfiles.tiktok },
                    { label: "YouTube", url: SITE_CONFIG.socialProfiles.youtube },
                  ]
                    .filter((item) => Boolean(item.url))
                    .map((item) => (
                      <a
                        key={item.label}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-[#2823BC]"
                      >
                        {item.label}
                      </a>
                    ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
              <div>
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#BAE6FD]">
                  Servicios
                </h4>
                <ul className="mt-4 space-y-2.5 text-sm text-white/90">
                  <li>
                    <Link href="/servicios#pantallas" className="hover:text-white hover:underline">
                      Pantallas Smart TV
                    </Link>
                  </li>
                  <li>
                    <Link href="/servicios#audio" className="hover:text-white hover:underline">
                      Audio Profesional
                    </Link>
                  </li>
                  <li>
                    <Link href="/compraventa" className="hover:text-white hover:underline">
                      Compraventa
                    </Link>
                  </li>
                  <li>
                    <Link href="/polizas-empresas" className="hover:text-white hover:underline">
                      Empresas y Redes
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#BAE6FD]">
                  Navegación
                </h4>
                <ul className="mt-4 space-y-2.5 text-sm text-white/90">
                  <li>
                    <Link href="/" className="hover:text-white hover:underline">
                      Inicio
                    </Link>
                  </li>
                  <li>
                    <Link href="/cobertura" className="hover:text-white hover:underline">
                      Cobertura Regional
                    </Link>
                  </li>
                  <li>
                    <Link href="/guias" className="hover:text-white hover:underline">
                      Guías Técnicas
                    </Link>
                  </li>
                  <li>
                    <a href="/#ubicacion" className="hover:text-white hover:underline">
                      Ubicación y Horarios
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#BAE6FD]">
                  Legal y Contacto
                </h4>
                <ul className="mt-4 space-y-2.5 text-sm text-white/90">
                  <li>
                    <Link href="/garantias-y-politicas" className="hover:text-white hover:underline">
                      Garantías y Políticas
                    </Link>
                  </li>
                  <li>
                    <Link href="/aviso-de-privacidad" className="hover:text-white hover:underline">
                      Aviso de Privacidad
                    </Link>
                  </li>
                  <li>
                    <a
                      href={buildWhatsAppUrl("Hola KorElec., requiero atención.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white hover:underline"
                    >
                      WhatsApp Directo
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE_CONFIG.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white hover:underline"
                    >
                      Google Maps
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-3 border-t border-white/20 py-6 pb-20 text-xs text-blue-100 sm:flex-row sm:items-center sm:pb-6 lg:pr-44">
            <span>
              © 2026 {SITE_CONFIG.brandName} Todos los derechos reservados.
            </span>
            <span>
              Respaldo tecnológico y sistemas por{" "}
              <strong className="font-semibold text-white">
                {SITE_CONFIG.parentBrand}
              </strong>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
