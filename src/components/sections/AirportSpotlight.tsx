"use client";

import Image from "next/image";
import { Plane, CheckCircle2, Phone, MessageSquare, ShieldCheck, ArrowRight, Clock, Users } from "lucide-react";
import { businessInfo, airportPricingList, getWhatsAppUrl } from "@/data/travelData";

export default function AirportSpotlight() {
  return (
    <section id="airport-transfer" className="py-16 lg:py-20 bg-white border-b border-slate-100">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-50 text-[#dc2626] text-xs font-bold uppercase tracking-wider mb-2.5">
            <Plane className="w-3.5 h-3.5" />
            <span>Bangalore Kempegowda Airport (BLR)</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-[#0b1325] tracking-tight">
            Reliable Airport Pickup &amp; Drop Services
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2.5">
            Fixed and transparent airport taxi rates across Bangalore with zero surge pricing. Timely pickups, clean vehicles, and courteous drivers.
          </p>
        </div>

        {/* Spotlight Featured Showcase Card */}
        <div className="bg-slate-50 rounded-3xl border border-slate-200 overflow-hidden shadow-xl mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Image Column */}
            <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-[440px]">
              <Image
                src="/images/airport-car.jpg"
                alt="Bangalore Airport Transfer Taxi Pickup"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent lg:hidden" />
              
              {/* Highlight Badge Overlay */}
              <div className="absolute top-4 left-4 bg-[#dc2626] text-white px-4 py-2 rounded-xl font-black text-sm shadow-lg flex items-center gap-1.5">
                <Plane className="w-4 h-4" />
                <span>Sedan Airport Transfer — ₹1,500/-</span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 bg-[#0b1325]/90 backdrop-blur-md text-white p-3.5 rounded-2xl border border-white/10 flex items-center justify-between text-xs">
                <div>
                  <div className="text-slate-400 text-[10px] uppercase font-semibold">Standard Package</div>
                  <div className="font-black text-sm">Kempegowda Intl Airport (BLR)</div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#ef4444] font-bold text-[11px]">
                  Fixed Rates
                </span>
              </div>
            </div>

            {/* Right Details Column */}
            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white">
              <div>
                <div className="text-xs font-bold text-[#dc2626] uppercase tracking-wider mb-1">
                  Punctual &amp; Guaranteed Transfers
                </div>
                <h3 className="text-2xl font-black text-[#0b1325] tracking-tight mb-4">
                  Airport Pickup &amp; Airport Drop Pricing
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Travel stress-free to Kempegowda International Airport with CM Tour&apos;s &amp; Travels. Whether you need an early morning pickup or a midnight drop, our fleet is ready for immediate booking.
                </p>

                {/* Pricing Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  {airportPricingList.map((item) => (
                    <div
                      key={item.category}
                      className={`p-3.5 rounded-2xl border text-center transition-all ${
                        item.popular
                          ? "border-[#dc2626] bg-red-50/50 shadow-sm"
                          : "border-slate-200 bg-slate-50"
                      }`}
                    >
                      <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">
                        {item.category}
                      </div>
                      <div className="text-xl font-black text-[#dc2626] my-1">
                        {item.price}
                      </div>
                      <div className="text-[10px] font-bold text-slate-700 bg-white/80 py-0.5 px-2 rounded-full inline-block border border-slate-200">
                        {item.capacity}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Key Benefits List */}
                <div className="grid grid-cols-2 gap-2.5 text-xs text-slate-700 font-medium mb-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>Airport Pickup &amp; Drop</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>No Surge or Hidden Fares</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>Spacious Boot for Luggage</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>Clean AC Cabs &amp; Polite Drivers</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
                <a
                  href={getWhatsAppUrl("Hello CM Tour's & Travels, I want to book an Airport Transfer.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[170px] py-3 px-5 rounded-xl bg-[#dc2626] hover:bg-[#b91c1c] text-white font-bold text-xs uppercase tracking-wider text-center shadow-lg shadow-red-600/25 transition-all flex items-center justify-center gap-2"
                >
                  <Plane className="w-4 h-4" />
                  <span>Book Airport Transfer</span>
                </a>

                <a
                  href={`tel:${businessInfo.primaryPhone}`}
                  className="py-3 px-5 rounded-xl bg-[#0b1325] hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider text-center transition-all flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#ef4444]" />
                  <span>Call: {businessInfo.primaryPhone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
