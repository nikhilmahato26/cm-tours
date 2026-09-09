"use client";

import {
  Clock,
  ShieldCheck,
  CarFront,
  MapPinned,
  PlaneTakeoff,
  Users2,
  Wind,
  CheckCircle2,
  Award,
  Smile,
} from "lucide-react";
import { whyChooseList } from "@/data/travelData";

const iconMap: Record<string, React.ReactNode> = {
  Clock: <Clock className="w-6 h-6 text-[#ef4444]" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-[#ef4444]" />,
  CarFront: <CarFront className="w-6 h-6 text-[#ef4444]" />,
  MapPinned: <MapPinned className="w-6 h-6 text-[#ef4444]" />,
  PlaneTakeoff: <PlaneTakeoff className="w-6 h-6 text-[#ef4444]" />,
  Users2: <Users2 className="w-6 h-6 text-[#ef4444]" />,
  Wind: <Wind className="w-6 h-6 text-[#ef4444]" />,
  CheckCircle2: <CheckCircle2 className="w-6 h-6 text-[#ef4444]" />,
  Award: <Award className="w-6 h-6 text-[#ef4444]" />,
  Smile: <Smile className="w-6 h-6 text-[#ef4444]" />,
};

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 lg:py-28 bg-[#0b1325] text-white relative overflow-hidden">
      {/* Background Ambience Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-600/20 border border-red-500/30 text-red-300 text-xs font-bold uppercase tracking-wider mb-3">
            <span>Customer-Focused Commitment</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
            Why Choose CM Tour&apos;s &amp; Travels
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            Your trusted transportation partner in Bangalore. We deliver dependable travel solutions, transparent pricing, and a versatile fleet tailored to your requirements.
          </p>
        </div>

        {/* 6 High-Contrast Dark Feature Cards (matching reference image) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseList.slice(0, 6).map((item, index) => (
            <div
              key={index}
              className="bg-[#131d36]/90 border border-slate-700/60 hover:border-red-500/50 rounded-2xl p-7 transition-all duration-300 hover:shadow-2xl hover:shadow-red-950/30 hover:-translate-y-1 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-red-600/15 border border-red-500/20 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-[#dc2626] transition-all duration-300">
                <div className="group-hover:text-white transition-colors duration-300">
                  {iconMap[item.icon] || <ShieldCheck className="w-6 h-6 text-[#ef4444]" />}
                </div>
              </div>

              <h3 className="text-lg font-black text-white mb-2.5 group-hover:text-red-300 transition-colors">
                {item.title}
              </h3>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Supporting 4 Features Pill Bar */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {whyChooseList.slice(6, 10).map((item, index) => (
            <div
              key={index}
              className="bg-[#11192e] border border-slate-800 rounded-xl p-4 flex items-center gap-3.5"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-800/80 flex items-center justify-center flex-shrink-0">
                {iconMap[item.icon]}
              </div>
              <div>
                <h4 className="text-xs font-bold text-white leading-tight">{item.title}</h4>
                <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
