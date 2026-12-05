import { BRAND_LOGOS } from "@/components/BrandLogos";

export function BrandMarquee() {
  const repeated = [...BRAND_LOGOS, ...BRAND_LOGOS];

  return (
    <section
      aria-label="Marcas atendidas"
      className="w-full overflow-hidden border-b border-slate-200 bg-[#F4F7FC] py-6 text-[#0A1024]"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-10 lg:px-8">
        <div className="shrink-0">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2823BC]">
            Multimarca en Taller
          </p>
          <p className="text-xs font-medium text-slate-600">
            Pantallas Smart TV, audio pro, proyectores y PCs.
          </p>
        </div>

        <div className="relative w-full min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="animate-marquee items-center gap-12">
            {repeated.map((brand, idx) => (
              <div
                key={`${brand.name}-${idx}`}
                title={brand.name}
                className="group flex shrink-0 items-center justify-center text-slate-700 transition-colors hover:text-[#2823BC]"
              >
                <svg
                  role="img"
                  aria-label={brand.name}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className={`${brand.sizeClass} transition-transform duration-200 group-hover:scale-110`}
                >
                  <path d={brand.d} />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
