"use client";

import Image from "next/image";
import { MapPin, ArrowUpRight } from "lucide-react";
import { galleryItems, getWhatsAppUrl } from "@/data/travelData";

export default function Gallery() {
  return (
    <section className="py-16 lg:py-24 bg-white border-b border-slate-100">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-[#dc2626] text-xs font-bold uppercase tracking-wider mb-2.5">
            <span>Visual Showcase</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-[#0b1325] tracking-tight">
            Journeys &amp; Destinations Across Karnataka
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2.5">
            From seamless airport drop-offs to outstation holiday getaways in Mysore, Coorg, and Nandi Hills — travel comfortably with CM Tour&apos;s &amp; Travels.
          </p>
        </div>

        {/* 6 Photo Tiles Grid (2 rows of 3 matching reference image) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="group relative h-64 sm:h-72 rounded-2xl overflow-hidden shadow-md border border-slate-100"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1325]/90 via-[#0b1325]/30 to-transparent" />

              {/* Top Tag */}
              <div className="absolute top-3.5 left-3.5">
                <span className="px-3 py-1 rounded-md bg-[#0b1325]/80 backdrop-blur-md text-white text-[11px] font-bold uppercase tracking-wider border border-white/10">
                  {item.tag}
                </span>
              </div>

              {/* Bottom Content Overlay */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base sm:text-lg font-black tracking-tight leading-snug">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-slate-300 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-[#ef4444]" />
                      <span>{item.location}</span>
                    </div>
                  </div>
                  <a
                    href={getWhatsAppUrl(`Hello CM Tour's & Travels, I want to inquire about trips to ${item.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl bg-[#dc2626] hover:bg-[#b91c1c] text-white flex items-center justify-center shadow-lg transition-transform group-hover:scale-110"
                    aria-label={`Enquire for ${item.title}`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
