"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Building2,
  ChevronDown,
  MapPin,
  Menu,
  MessageCircle,
  RefreshCw,
  Tv,
  Volume2,
  X,
} from "lucide-react";
import { KorelecLogo } from "@/components/KorelecLogo";
import { buildWhatsAppUrl } from "@/lib/korelec-data";
import { cn } from "@/lib/utils";

const MEGA_SERVICES = [
  {
    title: "Pantallas Smart TV y 4K",
    subtitle: "Tiras LED, fuentes y tarjetas Main",
    badge: "30–90 días garantía",
    href: "/servicios#pantallas",
    icon: Tv,
  },
  {
    title: "Audio Doméstico y Pro",
    subtitle: "Bafles activos, amplis y consolas",
    badge: "Sonideros y eventos",
    href: "/servicios#audio",
    icon: Volume2,
  },
  {
    title: "Compraventa Garantizada",
    subtitle: "Compramos tu TV dañada hoy",
    badge: "PCs y TVs 90 días",
    href: "/compraventa",
    icon: RefreshCw,
  },
  {
    title: "Empresas, Hoteles y Redes",
    subtitle: "Pólizas B2B y WiFi certificado",
    badge: "Facturación RFC",
    href: "/polizas-empresas",
    icon: Building2,
  },
];

const NAV_ITEMS = [
  { label: "Inicio", href: "/" },
  { label: "Compraventa", href: "/compraventa" },
  { label: "Empresas", href: "/polizas-empresas" },
  { label: "Cobertura", href: "/cobertura" },
  { label: "Guías", href: "/guias" },
  { label: "Garantías", href: "/garantias-y-politicas" },
];

const TICKER_TEXT =
  "+28 AÑOS DE EXPERIENCIA EN TALLER · DIAGNÓSTICO 100% ABONABLE · 3 FOTOS Y FOLIO AL INGRESO · ATENCIÓN REGIONAL FRENTE AL CIS · COMPRAMOS TU TV DESCOMPUESTA HOY ·";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="sticky top-0 z-50 w-full">
      {/* Deep KorElec Indigo-Blue Header (#302C9B -> #2823BC) */}
      <header className="relative border-b border-white/15 bg-gradient-to-r from-[#302C9B] via-[#2823BC] to-[#2823BC] shadow-lg shadow-[#161369]/25">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="shrink-0 transition-opacity duration-200 hover:opacity-90"
            aria-label="KorElec. Inicio"
          >
            <KorelecLogo variant="onBlue" />
          </Link>

          {/* Desktop Center Navigation + Clean Light Mega-Menu */}
          <nav
            className="hidden items-center gap-1 xl:flex"
            aria-label="Navegación principal"
          >
            <Link
              href="/"
              className={cn(
                "rounded-lg px-3 py-1.5 text-[13.5px] font-medium transition-colors",
                pathname === "/"
                  ? "bg-white/20 text-white"
                  : "text-white/90 hover:bg-white/12 hover:text-white"
              )}
            >
              Inicio
            </Link>

            <div
              ref={megaRef}
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                type="button"
                onClick={() => setMegaOpen((v) => !v)}
                aria-expanded={megaOpen}
                className={cn(
                  "inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-[13.5px] font-medium transition-colors",
                  pathname.startsWith("/servicios") || megaOpen
                    ? "bg-white/20 text-white"
                    : "text-white/90 hover:bg-white/12 hover:text-white"
                )}
              >
                <span>Servicios</span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    megaOpen && "rotate-180"
                  )}
                />
              </button>

              {megaOpen && (
                <div className="absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-3">
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 text-[#0A1024] shadow-2xl shadow-[#161369]/20">
                    <div className="grid grid-cols-2 gap-3">
                      {MEGA_SERVICES.map((srv) => {
                        const Icon = srv.icon;
                        return (
                          <Link
                            key={srv.href}
                            href={srv.href}
                            className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F4F7FC] p-3.5 transition-all hover:border-[#2823BC] hover:bg-white hover:shadow-md"
                          >
                            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2823BC]/10 text-[#2823BC] transition-colors group-hover:bg-[#2823BC] group-hover:text-white">
                              <Icon className="h-4 w-4" strokeWidth={1.75} />
                            </span>
                            <div className="min-w-0">
                              <div className="text-[13px] font-bold text-[#0A1024]">
                                {srv.title}
                              </div>
                              <p className="mt-0.5 text-[11.5px] font-medium text-slate-600">
                                {srv.subtitle}
                              </p>
                              <span className="mt-1.5 inline-block font-mono text-[10px] font-semibold text-[#2823BC]">
                                {srv.badge}
                              </span>
                            </div>
                          </Link>
                        );
                      })}
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3 text-xs">
                      <span className="font-mono text-[11px] text-slate-500">
                        Diagnóstico abonable · Frente al CIS Tecamachalco
                      </span>
                      <Link
                        href="/servicios"
                        className="inline-flex items-center gap-1 font-bold text-[#2823BC] hover:underline"
                      >
                        Ver catálogo completo <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {NAV_ITEMS.slice(1).map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-[13.5px] font-medium transition-colors",
                    active
                      ? "bg-white/20 text-white"
                      : "text-white/90 hover:bg-white/12 hover:text-white"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right High-Contrast Actions */}
          <div className="hidden items-center gap-2 xl:flex">
            <a
              href="/#ubicacion"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3.5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-white/20"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Ubicación</span>
            </a>

            <Link
              href="/#cotizador"
              className="rounded-lg bg-[#0A1024] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#172146]"
            >
              Cotizar
            </Link>

            <a
              href={buildWhatsAppUrl(
                "Hola KorElec., quiero cotizar una revisión o servicio."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-[13px] font-bold text-[#2823BC] shadow-md transition-transform duration-150 hover:-translate-y-0.5"
            >
              <MessageCircle className="h-3.5 w-3.5" strokeWidth={2.2} />
              <span>WhatsApp</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 xl:hidden"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-white/15 bg-[#1B177C] px-4 pb-6 pt-4 xl:hidden">
            <div className="flex flex-col gap-1.5">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-xl px-3.5 py-2.5 text-sm font-medium",
                  pathname === "/"
                    ? "bg-white text-[#2823BC]"
                    : "text-white hover:bg-white/10"
                )}
              >
                Inicio
              </Link>

              <button
                type="button"
                onClick={() => setMobileServicesOpen((v) => !v)}
                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-white hover:bg-white/10"
              >
                <span>Servicios</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform",
                    mobileServicesOpen && "rotate-180"
                  )}
                />
              </button>

              {mobileServicesOpen && (
                <div className="ml-3 flex flex-col gap-1 border-l border-[#7DD3FC]/40 pl-3">
                  {MEGA_SERVICES.map((srv) => (
                    <Link
                      key={srv.href}
                      href={srv.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-lg px-3 py-2 text-xs font-medium text-blue-100 hover:bg-white/10 hover:text-white"
                    >
                      {srv.title}
                    </Link>
                  ))}
                  <Link
                    href="/servicios"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2 text-xs font-bold text-[#7DD3FC]"
                  >
                    Ver todos los servicios →
                  </Link>
                </div>
              )}

              {NAV_ITEMS.slice(1).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl px-3.5 py-2.5 text-sm font-medium",
                    pathname.startsWith(item.href)
                      ? "bg-white text-[#2823BC]"
                      : "text-white hover:bg-white/10"
                  )}
                >
                  {item.label}
                </Link>
              ))}

              <a
                href={buildWhatsAppUrl(
                  "Hola KorElec., quiero cotizar una revisión o servicio."
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-[#2823BC]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Escribir por WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* High-Contrast Dark Indigo Ticker Strip */}
      <div className="overflow-hidden border-b border-white/15 bg-[#120F5E] py-1.5 text-blue-100">
        <div className="animate-ticker whitespace-nowrap font-mono text-[10.5px] font-medium uppercase tracking-[0.16em]">
          <span className="pr-8">{TICKER_TEXT}</span>
          <span className="pr-8">{TICKER_TEXT}</span>
        </div>
      </div>
    </div>
  );
}
