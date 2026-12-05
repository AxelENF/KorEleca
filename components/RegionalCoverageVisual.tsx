import { MapPin, MessageCircle, ShieldCheck } from "lucide-react";

const NEARBY_ZONES = [
  { name: "Acatzingo", time: "22 min" },
  { name: "Quecholac", time: "15 min" },
  { name: "Tlacotepec", time: "25 min" },
  { name: "Palmar de Bravo", time: "20 min" },
  { name: "Huixcolotla", time: "15 min" },
  { name: "Yehualtepec", time: "15 min" },
];

export function RegionalCoverageVisual() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#302C9B] via-[#2823BC] to-[#14116B] p-5 text-white shadow-xl">
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#BAE6FD]">
          <MapPin className="h-3 w-3 text-[#38BDF8]" />
          Sede Central · Frente al CIS
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[10.5px] font-bold text-[#7DD3FC]">
          <ShieldCheck className="h-3.5 w-3.5" />
          INEGI 2020
        </span>
      </div>

      <div className="relative z-10 mt-4">
        <div className="text-2xl font-extrabold tracking-tight text-white sm:text-[26px]">
          12 Municipios ·{" "}
          <span className="text-[#7DD3FC]">431,344 hab.</span>
        </div>
        <p className="mt-1 text-xs font-medium text-blue-100/90">
          Tecamachalco y región centro-oriente de Puebla
        </p>
      </div>

      <div className="relative z-10 mt-4 grid grid-cols-2 gap-2">
        {NEARBY_ZONES.map((zone) => (
          <div
            key={zone.name}
            className="flex items-center justify-between rounded-xl border border-white/15 bg-white/[0.08] px-3 py-2 text-xs backdrop-blur-sm"
          >
            <span className="truncate font-bold text-white">{zone.name}</span>
            <span className="ml-2 shrink-0 font-mono text-[10.5px] font-semibold text-[#7DD3FC]">
              {zone.time}
            </span>
          </div>
        ))}
      </div>

      <div className="relative z-10 mt-4 flex items-center gap-2 rounded-xl border border-white/15 bg-[#0A1024]/50 px-3.5 py-2.5 text-[11.5px] font-semibold text-[#BAE6FD]">
        <MessageCircle className="h-4 w-4 shrink-0 text-[#38BDF8]" />
        <span>Pre-orientación gratuita por WhatsApp antes de viajar</span>
      </div>
    </div>
  );
}
