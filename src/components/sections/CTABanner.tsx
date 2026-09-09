import { Phone, MessageSquare } from "lucide-react";
import { businessInfo, getWhatsAppUrl } from "@/data/travelData";

export default function CTABanner() {
  return (
    <section className="bg-gradient-to-r from-[#b91c1c] via-[#dc2626] to-[#ef4444] text-white py-14 relative overflow-hidden shadow-2xl">
      <div className="container mx-auto px-4 lg:px-8 text-center relative z-10 max-w-4xl">
        <span className="inline-block px-3.5 py-1 rounded-full bg-black/20 text-white text-xs font-bold uppercase tracking-wider mb-3">
          Quick &amp; Convenient Travel Booking
        </span>
        <h2 className="text-2xl sm:text-4xl font-black tracking-tight mb-4 text-white">
          Ready for a Smooth Journey in &amp; Around Bangalore?
        </h2>
        <p className="text-red-100 text-sm sm:text-base mb-8 max-w-2xl mx-auto leading-relaxed">
          From Bangalore Airport transfers starting at ₹1,500/- to outstation tours at ₹11/km, we provide dependable vehicles for every journey.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={`tel:${businessInfo.primaryPhone}`}
            className="px-8 py-3.5 rounded-full bg-[#f59e0b] hover:bg-[#d97706] text-[#0b1325] font-black text-sm uppercase tracking-wider shadow-lg shadow-black/20 transition-all transform hover:scale-105 flex items-center gap-2"
          >
            <Phone className="w-4 h-4 fill-current" />
            <span>Call Now: {businessInfo.primaryPhone}</span>
          </a>

          <a
            href={getWhatsAppUrl("Hello CM Tour's & Travels, I would like to book a vehicle right now.")}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded-full bg-white hover:bg-slate-100 text-[#dc2626] font-black text-sm uppercase tracking-wider shadow-lg shadow-black/20 transition-all transform hover:scale-105 flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>WhatsApp Booking</span>
          </a>
        </div>
      </div>
    </section>
  );
}
