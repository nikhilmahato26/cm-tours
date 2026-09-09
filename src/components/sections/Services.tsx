"use client";

import {
  Plane,
  Compass,
  Navigation,
  Car,
  Shield,
  Users,
  Bus,
  Building,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import { servicesList, getWhatsAppUrl } from "@/data/travelData";

const iconMap: Record<string, React.ReactNode> = {
  Plane: <Plane className="w-6 h-6 text-[#dc2626]" />,
  Compass: <Compass className="w-6 h-6 text-[#dc2626]" />,
  Navigation: <Navigation className="w-6 h-6 text-[#dc2626]" />,
  Car: <Car className="w-6 h-6 text-[#dc2626]" />,
  Shield: <Shield className="w-6 h-6 text-[#dc2626]" />,
  Users: <Users className="w-6 h-6 text-[#dc2626]" />,
  Bus: <Bus className="w-6 h-6 text-[#dc2626]" />,
  Building: <Building className="w-6 h-6 text-[#dc2626]" />,
};

export default function Services() {
  return (
    <section id="services" className="py-16 lg:py-24 bg-slate-50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100/70 text-[#dc2626] text-xs font-bold uppercase tracking-wider mb-2">
            <span>Comprehensive Travel Solutions</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-[#0b1325] tracking-tight">
            Our Travels &amp; Transport Services
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2.5">
            Wide range of vehicles and flexible travel packages tailored for airport transfers, city rides, outstation trips, family tours, and corporate groups.
          </p>
        </div>

        {/* 8 Services Grid (4 per row on desktop matching reference image) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {servicesList.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-red-200 transition-all duration-300 card-hover-effect flex flex-col justify-between group"
            >
              <div>
                {/* Icon & Badge Row */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-13 h-13 rounded-2xl bg-red-50 group-hover:bg-[#dc2626] flex items-center justify-center transition-colors duration-300">
                    <div className="group-hover:text-white transition-colors duration-300">
                      {iconMap[service.iconName] || <Car className="w-6 h-6 text-[#dc2626]" />}
                    </div>
                  </div>
                  {service.badge && (
                    <span className="text-[11px] font-black px-2.5 py-1 rounded-full bg-red-50 text-[#dc2626] border border-red-100">
                      {service.badge}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-lg font-black text-[#0b1325] mb-2 group-hover:text-[#dc2626] transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                  {service.shortDesc}
                </p>
              </div>

              {/* Tag & Action Link */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  {service.tag}
                </span>
                <a
                  href={getWhatsAppUrl(`Hello CM Tour's & Travels, I would like to enquire about ${service.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-extrabold text-[#dc2626] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1"
                >
                  <span>Enquire</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Category Pill Tags */}
        <div className="mt-10 p-5 rounded-2xl bg-white border border-slate-200 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-slate-700 font-semibold text-center">
          <span className="text-[#dc2626] uppercase tracking-wider font-black">
            Specialized In:
          </span>
          <span className="px-3 py-1 rounded-full bg-slate-100">Per-Day Vehicle Rental</span>
          <span className="px-3 py-1 rounded-full bg-slate-100">Group Transportation</span>
          <span className="px-3 py-1 rounded-full bg-slate-100">Family Travel</span>
          <span className="px-3 py-1 rounded-full bg-slate-100">Corporate Travel</span>
          <span className="px-3 py-1 rounded-full bg-slate-100">All Types of Vehicle Rental</span>
        </div>
      </div>
    </section>
  );
}
