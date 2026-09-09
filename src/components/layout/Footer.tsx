import Link from "next/link";
import { Phone, Mail, MapPin, Compass, ArrowUp, ChevronRight } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { businessInfo, getWhatsAppUrl } from "@/data/travelData";

export default function Footer() {
  return (
    <footer className="bg-[#0b1325] text-white pt-16 pb-24 lg:pb-12 border-t border-slate-800">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          {/* Col 1: Brand Summary (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="light" />
            <p className="text-xs text-slate-300 leading-relaxed max-w-sm pt-2">
              <strong>CM Tour&apos;s &amp; Travels</strong> is a premier Bangalore-based travel and transport service provider. We deliver comfortable, punctual, and reliable vehicles for Kempegowda Airport transfers, local city commuting, and outstation trips across Karnataka.
            </p>
            <div className="pt-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                Available Booking Hotlines:
              </span>
              <div className="flex flex-wrap gap-2 text-xs font-black text-white">
                <a
                  href={`tel:${businessInfo.primaryPhone}`}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-[#dc2626] transition-colors"
                >
                  {businessInfo.primaryPhone}
                </a>
                <a
                  href={`tel:${businessInfo.secondaryPhone}`}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-[#dc2626] transition-colors"
                >
                  {businessInfo.secondaryPhone}
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-black uppercase tracking-wider text-white border-l-2 border-[#dc2626] pl-2.5">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <a href="#home" className="hover:text-red-400 transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>Home</span>
                </a>
              </li>
              <li>
                <a href="#airport-transfer" className="hover:text-red-400 transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>Airport Transfer</span>
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-red-400 transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>Our Services</span>
                </a>
              </li>
              <li>
                <a href="#fleet" className="hover:text-red-400 transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>Our Fleet</span>
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-red-400 transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>Pricing Packages</span>
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-red-400 transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>Why Choose Us</span>
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-red-400 transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>About Us</span>
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-red-400 transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                  <span>Contact Us</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Vehicle Fleet & Capacities (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-black uppercase tracking-wider text-white border-l-2 border-[#dc2626] pl-2.5">
              Fleet &amp; Capacity
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center justify-between border-b border-slate-800/60 pb-1.5">
                <span>Sedan (Dzire / Etios)</span>
                <span className="text-[#ef4444] font-bold">4+1 Seater</span>
              </li>
              <li className="flex items-center justify-between border-b border-slate-800/60 pb-1.5">
                <span>Maruti Ertiga MPV</span>
                <span className="text-[#ef4444] font-bold">5+1 / 6+1</span>
              </li>
              <li className="flex items-center justify-between border-b border-slate-800/60 pb-1.5">
                <span>Innova Crysta SUV</span>
                <span className="text-[#ef4444] font-bold">6+1 Seater</span>
              </li>
              <li className="flex items-center justify-between border-b border-slate-800/60 pb-1.5">
                <span>Tempo Traveller (AC/Non-AC)</span>
                <span className="text-[#ef4444] font-bold">12+1 Seater</span>
              </li>
              <li className="flex items-center justify-between border-b border-slate-800/60 pb-1.5">
                <span>Mini Tourist Bus</span>
                <span className="text-[#ef4444] font-bold">22 / 33 Seater</span>
              </li>
              <li className="flex items-center justify-between pb-1">
                <span>Luxury Coach Buses</span>
                <span className="text-[#ef4444] font-bold">45 / 50 Seater</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Office Address & Contact (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-black uppercase tracking-wider text-white border-l-2 border-[#dc2626] pl-2.5">
              Bangalore Office
            </h4>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#ef4444] flex-shrink-0 mt-0.5" />
                <span>
                  Bright Way School Road, Doddagowdanapalya, Bangalore – 560061
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#ef4444] flex-shrink-0" />
                <a href={`tel:${businessInfo.primaryPhone}`} className="hover:text-red-400">
                  {businessInfo.primaryPhone} / {businessInfo.secondaryPhone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#ef4444] flex-shrink-0" />
                <a href={`mailto:${businessInfo.email}`} className="hover:text-red-400 break-all">
                  {businessInfo.email}
                </a>
              </div>

              <div className="pt-2">
                <a
                  href={getWhatsAppUrl("Hello CM Tour's & Travels, I want to inquire about your cab services.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-3 rounded-lg bg-[#25d366] hover:bg-[#1eb956] text-white font-bold text-xs text-center inline-block transition-colors"
                >
                  Quick WhatsApp Chat
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            &copy; {new Date().getFullYear()} <strong>CM Tour&apos;s &amp; Travels</strong>. All rights reserved. Bangalore, Karnataka.
          </div>
          <div className="flex items-center gap-4 text-slate-400 text-[11px]">
            <span>Airport Taxi Bangalore</span>
            <span>•</span>
            <span>Outstation Cab Bangalore</span>
            <span>•</span>
            <span>Tempo Traveller Bangalore</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
