import React from "react";
import { MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";

export default function WhatsAppFloat() {
  const prefilled = encodeURIComponent(
    "Hello Eternity Events, I would like to discuss planning an upcoming celebration."
  );

  return (
    <a
      href={`https://wa.me/${SITE_INFO.whatsappNumber}?text=${prefilled}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Eternity Events"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-[#1A1512] text-[#FAF6F0] border border-gold/50 px-4 py-3 rounded-full shadow-xl hover:bg-gold hover:text-[#1A1512] transition-colors min-h-[44px]"
    >
      <MessageCircle className="w-5 h-5 text-gold group-hover:text-[#1A1512]" />
      <span className="hidden sm:inline text-xs font-semibold uppercase tracking-wider">
        WhatsApp
      </span>
    </a>
  );
}
