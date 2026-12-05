"use client";

import { MapPin, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/korelec-data";

export function MobileActionBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 px-3 py-2.5 shadow-[0_-8px_24px_rgba(10,16,36,0.08)] backdrop-blur-xl lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={buildWhatsAppUrl(
            "Hola KorElec., quiero cotizar una reparación o compraventa."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2823BC] px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-[#2823BC]/25"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={2} />
          <span>WhatsApp Directo</span>
        </a>

        <a
          href={SITE_CONFIG.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-[#F4F7FC] px-4 py-2.5 text-xs font-semibold text-[#0A1024]"
        >
          <MapPin className="h-4 w-4 text-[#2823BC]" strokeWidth={2} />
          <span>Cómo Llegar</span>
        </a>
      </div>
    </div>
  );
}
