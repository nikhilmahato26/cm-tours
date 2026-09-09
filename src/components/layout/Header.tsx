"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Menu, X, MessageSquare, ShieldCheck, ChevronRight } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { businessInfo, getWhatsAppUrl } from "@/data/travelData";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Airport Transfer", href: "#airport-transfer" },
  { name: "Our Services", href: "#services" },
  { name: "Our Fleet", href: "#fleet" },
  { name: "Pricing", href: "#pricing" },
  { name: "Why Choose Us", href: "#why-us" },
  { name: "About Us", href: "#about" },
  { name: "Contact Us", href: "#contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Notification & Contact Bar */}
      <div className="bg-[#0b1325] text-slate-300 text-xs py-2 border-b border-slate-800 hidden md:block">
        <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#ef4444]" />
              <span>Doddagowdanapalya, Bangalore – 560061</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#ef4444]" />
              <a href={`mailto:${businessInfo.email}`} className="hover:text-white transition-colors">
                {businessInfo.email}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2 font-semibold text-white">
              <Phone className="w-3.5 h-3.5 text-[#ef4444]" />
              <a href={`tel:${businessInfo.primaryPhone}`} className="hover:text-red-400 transition-colors">
                {businessInfo.primaryPhone}
              </a>
              <span className="text-slate-500">/</span>
              <a href={`tel:${businessInfo.secondaryPhone}`} className="hover:text-red-400 transition-colors">
                {businessInfo.secondaryPhone}
              </a>
            </div>
            <a
              href={getWhatsAppUrl("Hello CM Tour's & Travels, I want to book a cab / rental.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#25d366]/20 text-[#25d366] hover:bg-[#25d366] hover:text-white font-medium transition-all text-[11px]"
            >
              <MessageSquare className="w-3 h-3" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div
        className={`bg-white transition-all duration-200 ${
          scrolled ? "shadow-md py-2.5" : "shadow-sm py-3.5"
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Logo />

          {/* Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-1 lg:space-x-1.5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[13px] font-semibold text-slate-700 hover:text-[#dc2626] hover:bg-slate-50 px-3 py-1.5 rounded-lg transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Area */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${businessInfo.primaryPhone}`}
              className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0b1325] text-xs font-bold transition-all"
            >
              <div className="w-7 h-7 rounded-lg bg-[#dc2626] text-white flex items-center justify-center">
                <Phone className="w-3.5 h-3.5" />
              </div>
              <div className="text-left">
                <div className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Call For Booking</div>
                <div className="text-xs font-black">{businessInfo.primaryPhone}</div>
              </div>
            </a>

            <a
              href="#booking-widget"
              className="px-5 py-2.5 rounded-xl bg-[#dc2626] hover:bg-[#b91c1c] text-white text-xs font-bold shadow-md shadow-red-600/20 hover:shadow-red-600/35 transition-all flex items-center gap-1.5"
            >
              <span>Book Now</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Hamburger & Call */}
          <div className="flex items-center gap-2 xl:hidden">
            <a
              href={`tel:${businessInfo.primaryPhone}`}
              className="w-9 h-9 rounded-lg bg-[#dc2626] text-white flex items-center justify-center shadow-sm"
              aria-label="Call Now"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-800 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          <div className="container mx-auto px-4 py-5 space-y-4">
            <div className="grid grid-cols-1 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2.5 rounded-lg text-sm font-semibold text-slate-800 hover:bg-red-50 hover:text-[#dc2626] transition-colors flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </a>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
              <div className="flex items-center justify-between text-xs text-slate-600 px-1">
                <span>Direct Contact:</span>
                <span className="font-bold text-[#0b1325]">{businessInfo.primaryPhone}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${businessInfo.primaryPhone}`}
                  className="w-full py-2.5 rounded-lg bg-[#0b1325] text-white text-center text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Now</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-lg bg-[#25d366] text-white text-center text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
