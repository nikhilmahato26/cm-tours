"use client";

import { useState } from "react";
import Image from "next/image";
import { Users, Fuel, ShieldCheck, Wind, MessageSquare, Phone, ChevronRight } from "lucide-react";
import { fleetList, getWhatsAppUrl, businessInfo } from "@/data/travelData";

const categories = ["All", "Sedan", "SUV", "MPV", "Tempo Traveller", "Bus"];

export default function Fleet() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredFleet =
    activeCategory === "All"
      ? fleetList
      : fleetList.filter((item) => item.category === activeCategory);

  return (
    <section id="fleet" className="py-16 lg:py-24 bg-white border-t border-slate-100">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-[#dc2626] text-xs font-bold uppercase tracking-wider mb-2.5">
            <span>Well-Maintained Bangalore Fleet</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-[#0b1325] tracking-tight">
            Our Premium Vehicle Fleet
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2.5">
            Choose from a wide variety of clean, comfortable, and reliable vehicles for airport runs, local commuting, outstation tours, and large group journeys.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                activeCategory === cat
                  ? "bg-[#dc2626] text-white shadow-md shadow-red-600/30"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 8 Fleet Cards Grid (matching reference image 4 columns x 2 rows) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredFleet.map((vehicle) => (
            <div
              key={vehicle.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 card-hover-effect flex flex-col justify-between group"
            >
              {/* Image Container */}
              <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                <Image
                  src={vehicle.image}
                  alt={vehicle.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#0b1325]/90 text-white text-[10px] font-extrabold uppercase tracking-wider">
                  {vehicle.category}
                </div>

                {/* Capacity Badge */}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#dc2626] text-white text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-sm">
                  <Users className="w-3 h-3" />
                  <span>{vehicle.capacity}</span>
                </div>

                {/* Price Display Ribbon */}
                <div className="absolute bottom-2.5 left-3 right-3 px-3 py-1 rounded-lg bg-white/95 backdrop-blur-md text-[#0b1325] text-xs font-black shadow-sm flex items-center justify-between">
                  <span>Rate:</span>
                  <span className="text-[#dc2626]">{vehicle.rateDisplay}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-black text-[#0b1325] mb-2 group-hover:text-[#dc2626] transition-colors">
                    {vehicle.name}
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed mb-4 line-clamp-3">
                    {vehicle.description}
                  </p>

                  {/* Feature Tags */}
                  <div className="grid grid-cols-2 gap-1.5 mb-5">
                    {vehicle.features.slice(0, 4).map((feat, idx) => (
                      <div
                        key={idx}
                        className="text-[11px] font-semibold text-slate-600 bg-slate-50 px-2 py-1 rounded-md border border-slate-100 truncate"
                      >
                        • {feat}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                  <a
                    href={getWhatsAppUrl(
                      `Hello CM Tour's & Travels, I am interested in booking ${vehicle.name} (${vehicle.capacity}). Please confirm availability and rates.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3 rounded-xl bg-[#dc2626] hover:bg-[#b91c1c] text-white font-extrabold text-xs text-center shadow-md shadow-red-600/20 transition-all flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Enquire Now</span>
                  </a>
                  <a
                    href={`tel:${businessInfo.primaryPhone}`}
                    className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0b1325] transition-colors"
                    aria-label={`Call for ${vehicle.name}`}
                  >
                    <Phone className="w-4 h-4 text-[#dc2626]" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Capacity Confirmation Note */}
        <div className="mt-12 p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center max-w-4xl mx-auto">
          <h4 className="text-sm font-black text-[#0b1325] uppercase tracking-wider mb-2">
            Seating Capacity Options Available
          </h4>
          <p className="text-xs text-slate-600 max-w-2xl mx-auto mb-4">
            We provide exact seating capacity options suited for solo trips to large groups:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs font-bold">
            {["4+1 Seater", "5+1 Seater", "6+1 Seater", "12+1 Seater", "22 Seater", "33 Seater", "45 Seater", "50 Seater"].map(
              (cap) => (
                <span
                  key={cap}
                  className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 shadow-sm text-slate-800"
                >
                  {cap}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
