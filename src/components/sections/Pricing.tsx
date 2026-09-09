"use client";

import { Check, Phone, MessageSquare, ShieldAlert, Plane, Navigation, Info } from "lucide-react";
import { businessInfo, airportPricingList, outstationPricingList, getWhatsAppUrl } from "@/data/travelData";

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-[#dc2626] text-xs font-bold uppercase tracking-wider mb-2.5">
            <span>Transparent Rates</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#0b1325] tracking-tight">
            Clear &amp; Affordable Pricing
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3">
            Honest rates with zero hidden costs. Fixed pricing for Bangalore airport journeys and clear Per Day rates for outstation travels.
          </p>
        </div>

        {/* Two Pricing Groups Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* GROUP 1: Airport Transfer (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-red-50 text-[#dc2626] text-xs font-bold uppercase tracking-wider">
                  <Plane className="w-3.5 h-3.5" />
                  <span>Airport Transfer Pricing</span>
                </div>
                <span className="text-[11px] font-bold text-slate-500 uppercase">Fixed Rates</span>
              </div>

              <h3 className="text-2xl font-black text-[#0b1325] mb-2">
                Bangalore Airport (BLR)
              </h3>
              <p className="text-xs text-slate-600 mb-6">
                Applicable for both Airport Pickup and Airport Drop anywhere in Bangalore.
              </p>

              {/* Airport Pricing Cards */}
              <div className="space-y-3.5">
                {airportPricingList.map((item) => (
                  <div
                    key={item.category}
                    className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 hover:border-red-300 hover:bg-red-50/30 transition-all flex items-center justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-black text-[#0b1325]">{item.category}</span>
                        <span className="text-[10px] font-bold text-slate-600 bg-white px-2 py-0.5 rounded border border-slate-200">
                          {item.capacity}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">{item.description}</p>
                    </div>
                    <div className="text-right pl-3">
                      <div className="text-xl font-black text-[#dc2626] whitespace-nowrap">{item.price}</div>
                      <a
                        href={getWhatsAppUrl(
                          `Hello CM Tour's & Travels, I want to book ${item.category} Airport Transfer at ${item.price}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-bold text-[#dc2626] hover:underline"
                      >
                        Book Now →
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100">
              <a
                href={getWhatsAppUrl("Hello CM Tour's & Travels, I would like to book an Airport Taxi.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-[#dc2626] hover:bg-[#b91c1c] text-white font-extrabold text-xs uppercase tracking-wider text-center shadow-md shadow-red-600/25 transition-all flex items-center justify-center gap-2"
              >
                <Plane className="w-4 h-4" />
                <span>Book Airport Taxi Now</span>
              </a>
            </div>
          </div>

          {/* GROUP 2: Local & Outstation Pricing (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-50 text-[#0b1325] text-xs font-bold uppercase tracking-wider">
                  <Navigation className="w-3.5 h-3.5 text-[#dc2626]" />
                  <span>Local &amp; Outstation Pricing</span>
                </div>
                <span className="text-xs font-black text-[#dc2626] bg-red-50 px-2.5 py-1 rounded-lg border border-red-100">
                  Per Day — 300 KM
                </span>
              </div>

              <h3 className="text-2xl font-black text-[#0b1325] mb-2">
                Outstation &amp; Intercity Rental Rates
              </h3>
              <p className="text-xs text-slate-600 mb-6">
                All outstation travel operates on our standard <strong>Per Day — 300 KM</strong> package across Karnataka, Tamil Nadu, and neighboring states.
              </p>

              {/* Table / List */}
              <div className="space-y-3">
                {outstationPricingList.map((item) => (
                  <div
                    key={item.vehicle}
                    className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 hover:border-blue-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-200/80 flex items-center justify-center font-bold text-xs text-[#0b1325]">
                        {item.category.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-black text-[#0b1325]">{item.vehicle}</span>
                          {item.capacity && (
                            <span className="text-[10px] font-bold text-slate-600 bg-white px-2 py-0.5 rounded border border-slate-200">
                              {item.capacity}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          Package: <span className="font-semibold text-slate-700">{item.packageNote}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200">
                      <div className="text-left sm:text-right">
                        <div className="text-xl font-black text-[#0b1325]">{item.rate}</div>
                      </div>
                      <a
                        href={getWhatsAppUrl(
                          `Hello CM Tour's & Travels, I want to enquire about ${item.vehicle} at ${item.rate} (${item.packageNote}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-1.5 px-3 rounded-lg bg-[#0b1325] hover:bg-[#dc2626] text-white text-xs font-bold transition-colors whitespace-nowrap"
                      >
                        Enquire
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-slate-500">
                Transparent billing based on actual odometer reading.
              </div>
              <a
                href={`tel:${businessInfo.primaryPhone}`}
                className="py-2 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0b1325] text-xs font-bold inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-[#dc2626]" />
                <span>Call: {businessInfo.primaryPhone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Custom Quote Notice Box */}
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 sm:p-6 text-center max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-full bg-amber-200/70 text-amber-800 flex items-center justify-center flex-shrink-0">
              <Info className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-amber-900">
                Custom Trips, Larger Coaches or Special Routes?
              </h4>
              <p className="text-xs text-amber-800/90 mt-0.5">
                For other vehicles, routes, requirements, and customized trips, contact us for a quote.
              </p>
            </div>
          </div>
          <a
            href={getWhatsAppUrl("Hello CM Tour's & Travels, I would like a custom quote for my trip requirements.")}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 px-5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-colors shadow-sm"
          >
            Get Custom Quote
          </a>
        </div>
      </div>
    </section>
  );
}
