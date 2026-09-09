import { Phone, MessageSquare, Car } from "lucide-react";
import { businessInfo, getWhatsAppUrl } from "@/data/travelData";

export default function MobileBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 py-2.5 px-4 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] lg:hidden">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        {/* Call Button */}
        <a
          href={`tel:${businessInfo.primaryPhone}`}
          className="py-2.5 px-2 rounded-xl bg-[#0b1325] text-white flex flex-col items-center justify-center gap-1 shadow-sm active:scale-95 transition-transform"
        >
          <Phone className="w-4 h-4 text-[#ef4444]" />
          <span className="text-[11px] font-extrabold uppercase tracking-tight leading-none">Call</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href={getWhatsAppUrl("Hello CM Tour's & Travels, I would like to book a ride.")}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2.5 px-2 rounded-xl bg-[#25d366] text-white flex flex-col items-center justify-center gap-1 shadow-sm active:scale-95 transition-transform"
        >
          <MessageSquare className="w-4 h-4" />
          <span className="text-[11px] font-extrabold uppercase tracking-tight leading-none">WhatsApp</span>
        </a>

        {/* Book Now Button */}
        <a
          href="#booking-widget"
          className="py-2.5 px-2 rounded-xl bg-[#dc2626] text-white flex flex-col items-center justify-center gap-1 shadow-sm active:scale-95 transition-transform"
        >
          <Car className="w-4 h-4" />
          <span className="text-[11px] font-extrabold uppercase tracking-tight leading-none">Book Now</span>
        </a>
      </div>
    </div>
  );
}
