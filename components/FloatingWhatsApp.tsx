"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/korelec-data";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(
        "Hola KorElec., quiero información sobre reparación o compraventa."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar a KorElec. por WhatsApp"
      className="fixed bottom-5 right-5 z-50 hidden items-center gap-2.5 whitespace-nowrap rounded-full border border-white/25 bg-[#2823BC] px-4 py-3 text-sm font-semibold text-white shadow-2xl shadow-[#161369]/40 backdrop-blur-xl transition-all duration-200 hover:-translate-y-1 hover:bg-[#302C9B] lg:inline-flex"
    >
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
      </span>
      <MessageCircle className="h-4 w-4 shrink-0 text-white" strokeWidth={2} />
      <span>WhatsApp Directo</span>
    </a>
  );
}
