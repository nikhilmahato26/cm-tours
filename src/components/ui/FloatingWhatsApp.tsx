"use client";

import { MessageSquare } from "lucide-react";
import { getWhatsAppUrl } from "@/data/travelData";

export default function FloatingWhatsApp() {
  return (
    <aside aria-label="WhatsApp Support" className="fixed bottom-20 lg:bottom-7 right-5 z-40">
      <a
        href={getWhatsAppUrl("Hello CM Tour's & Travels, I would like to enquire about vehicle rental/travel services.")}
        target="_blank"
        rel="noopener noreferrer"
        className="relative group flex items-center justify-center w-14 h-14 rounded-full bg-[#25d366] text-white shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 glow-green"
        aria-label="Chat on WhatsApp with CM Tour's & Travels"
      >
        {/* Pulsating Ping Effect */}
        <span className="absolute -inset-1 rounded-full bg-[#25d366] opacity-40 animate-ping -z-10 pointer-events-none" />

        {/* WhatsApp Icon */}
        <MessageSquare className="w-7 h-7 fill-current" />

        {/* Hover Tooltip */}
        <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-[#0b1325] text-white text-xs font-bold py-1.5 px-3 rounded-xl whitespace-nowrap shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 hidden sm:block">
          Need a Cab? Chat Now
        </span>
      </a>
    </aside>
  );
}
