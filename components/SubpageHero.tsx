import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/korelec-data";

export function SubpageHero({
  breadcrumb,
  badge,
  titleBold,
  titleLight,
  description,
  ctaText,
  whatsappMessage,
}: {
  breadcrumb: string;
  badge: string;
  titleBold: string;
  titleLight: string;
  description: string;
  ctaText: string;
  whatsappMessage: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-[#F4F7FC] via-white to-white py-14 text-[#0A1024] sm:py-20">
      <div className="bg-light-grid pointer-events-none absolute inset-0 opacity-75" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-8%] h-[420px] w-[420px] rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(40,35,188,0.14) 0%, rgba(40,35,188,0) 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-2 text-xs font-medium text-slate-500"
        >
          <Link href="/" className="hover:text-[#2823BC]">
            Inicio
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-[#0A1024]">{breadcrumb}</span>
        </nav>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#2823BC]/20 bg-[#2823BC]/[0.06] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2823BC]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2823BC]" />
          <span>{badge}</span>
        </div>

        <h1 className="mt-5 max-w-4xl text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#0A1024] sm:text-5xl">
          <span className="font-extrabold">{titleBold} </span>
          {titleLight && (
            <span className="font-extrabold text-[#2823BC]">{titleLight}</span>
          )}
        </h1>

        <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-slate-600 sm:text-lg">
          {description}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <a
            href={buildWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-[#2823BC] py-2 pl-5 pr-2 text-sm font-semibold text-white shadow-xl shadow-[#2823BC]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#302C9B]"
          >
            <span>{ctaText}</span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#2823BC] transition-transform duration-200 group-hover:rotate-12">
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </span>
          </a>

          <Link
            href="/"
            className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0A1024] transition-colors hover:border-[#2823BC] hover:text-[#2823BC]"
          >
            Volver al Inicio
          </Link>
        </div>
      </div>
    </section>
  );
}
