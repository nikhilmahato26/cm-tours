import Image from "next/image";
import { CheckCircle2, Shield, Users, Car, MapPin } from "lucide-react";
import { businessInfo, getWhatsAppUrl } from "@/data/travelData";

export default function AboutUs() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Authentic Imagery Collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative h-[380px] sm:h-[460px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="/images/gallery-5.jpg"
                alt="CM Tour's & Travels Bangalore Group Travel"
                fill
                className="object-cover"
              />
            </div>

            {/* Overlapping Floating Badge */}
            <div className="absolute -bottom-6 -right-2 sm:right-6 bg-[#0b1325] text-white p-5 rounded-2xl shadow-2xl border border-slate-700 max-w-xs">
              <div className="flex items-center gap-2 text-[#ef4444] text-xs font-bold uppercase mb-1">
                <MapPin className="w-4 h-4" />
                <span>Bangalore, Karnataka</span>
              </div>
              <div className="text-sm font-black leading-snug">
                Convenient &amp; Comfortable Travel Solutions
              </div>
              <p className="text-[11px] text-slate-300 mt-1">
                Serving airport transfers, local city commuters &amp; outstation tours across South India.
              </p>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100/80 text-[#dc2626] text-xs font-bold uppercase tracking-wider">
              <span>About CM Tour&apos;s &amp; Travels</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-[#0b1325] tracking-tight leading-tight">
              Bangalore&apos;s Dedicated Travel &amp; Transport Partner
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              <strong>CM Tour&apos;s &amp; Travels</strong> is a Bangalore-based travel and transport service offering a wide range of vehicles for airport transfers, local journeys, outstation trips, family travel, group transportation, and customized travel requirements.
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We focus on convenience, comfortable transportation, vehicle variety, local and outstation travel, and customer-focused service. Whether you are catching a flight at Kempegowda International Airport, arranging transport for a grand family event, or planning a weekend excursion to Mysore or Coorg, our diverse fleet is at your service.
            </p>

            {/* Core Commitments List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-[#dc2626] flex-shrink-0" />
                <span>Comfortable &amp; Clean Vehicles</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-[#dc2626] flex-shrink-0" />
                <span>Local &amp; Outstation Travel</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-[#dc2626] flex-shrink-0" />
                <span>Fixed Airport Pickup &amp; Drop</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-[#dc2626] flex-shrink-0" />
                <span>Wide Range: 4 to 50 Seater</span>
              </div>
            </div>

            {/* CTA row */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href={getWhatsAppUrl("Hello CM Tour's & Travels, I would like to enquire about travel bookings.")}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-[#dc2626] hover:bg-[#b91c1c] text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-red-600/20 transition-all"
              >
                Plan Your Journey
              </a>
              <a
                href={`tel:${businessInfo.primaryPhone}`}
                className="px-6 py-3 rounded-xl bg-white border border-slate-300 text-slate-800 text-xs font-bold uppercase tracking-wider hover:bg-slate-100 transition-colors"
              >
                Call Us: {businessInfo.primaryPhone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
