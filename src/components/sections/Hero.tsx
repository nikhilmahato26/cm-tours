"use client";

import { useState } from "react";
import {
  Phone,
  MessageSquare,
  MapPin,
  Calendar,
  Clock,
  Car,
  ChevronRight,
  Shield,
  Plane,
  Sparkles,
  Users,
} from "lucide-react";
import { businessInfo, getWhatsAppUrl } from "@/data/travelData";

export default function Hero() {
  const [activeTab, setActiveTab] = useState<"airport" | "outstation" | "local">("airport");
  const [airportType, setAirportType] = useState<"drop" | "pickup">("drop");
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropLocation, setDropLocation] = useState("");
  const [vehicle, setVehicle] = useState("Sedan");
  const [travelDate, setTravelDate] = useState("");
  const [travelTime, setTravelTime] = useState("");

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let message = "";

    if (activeTab === "airport") {
      const typeStr = airportType === "drop" ? "Airport Drop" : "Airport Pickup";
      message = `Hello CM Tour's & Travels, I would like to book an ${typeStr}.\n- Location: ${pickupLocation || "Bangalore"}\n- Vehicle: ${vehicle}\n- Date: ${travelDate || "Immediate"}\n- Time: ${travelTime || "Flexible"}`;
    } else if (activeTab === "outstation") {
      message = `Hello CM Tour's & Travels, I want to book an Outstation Cab (Per Day — 300 KM package).\n- Pickup: ${pickupLocation || "Bangalore"}\n- Destination: ${dropLocation || "Outstation"}\n- Vehicle: ${vehicle}\n- Travel Date: ${travelDate || "Upcoming"}`;
    } else {
      message = `Hello CM Tour's & Travels, I want to book a Local City Cab / Per-Day Rental.\n- Pickup Area: ${pickupLocation || "Bangalore"}\n- Vehicle: ${vehicle}\n- Date & Time: ${travelDate} ${travelTime}`;
    }

    window.open(getWhatsAppUrl(message), "_blank");
  };

  return (
    <section id="home" className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-[#0b1325]">
      {/* Background Image with Gradient Overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-luminosity"
        style={{
          backgroundImage: "url('/images/hero-banner.jpg')",
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#0b1325] via-[#0b1325]/90 to-[#0b1325]/75 lg:to-transparent" />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#0b1325] via-transparent to-[#0b1325]/80" />

      {/* Hero Content Container */}
      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Headlines & Action CTAs */}
          <div className="lg:col-span-7 text-white space-y-6">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/20 border border-red-500/30 text-red-300 text-xs font-bold tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-[#ef4444] animate-ping" />
              <span>Bangalore&apos;s Trusted Travels &amp; Transport</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl xl:text-6xl font-black tracking-tight leading-[1.1] text-white">
              Reliable Travel &amp; <br />
              <span className="text-[#ef4444]">Transport Services</span> <br />
              in Bangalore
            </h1>

            {/* Supporting Text */}
            <p className="text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed font-normal">
              Comfortable vehicles, reliable transportation and convenient travel solutions for airport transfers, local travel, outstation trips and group journeys.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <a
                href="#booking-widget"
                className="px-6 py-3.5 rounded-xl bg-[#dc2626] hover:bg-[#b91c1c] text-white font-bold text-sm shadow-xl shadow-red-600/30 hover:shadow-red-600/50 transition-all flex items-center gap-2 transform hover:-translate-y-0.5"
              >
                <Car className="w-4 h-4" />
                <span>Book a Vehicle</span>
              </a>

              <a
                href={`tel:${businessInfo.primaryPhone}`}
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm backdrop-blur-md border border-white/20 transition-all flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#ef4444]" />
                <span>Call Now</span>
              </a>

              <a
                href={getWhatsAppUrl("Hello CM Tour's & Travels, I want to book a vehicle.")}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-[#25d366] hover:bg-[#1eb956] text-white font-bold text-sm shadow-xl shadow-green-600/25 transition-all flex items-center gap-2 transform hover:-translate-y-0.5"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Now</span>
              </a>
            </div>

            {/* Vehicle Fleet Highlights Strip */}
            <div className="pt-6 border-t border-slate-800/80">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                Available Fleet in Bangalore
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-200">
                {["Sedan (4+1)", "SUV (6+1)", "Ertiga MPV", "Innova Crysta", "Tempo Traveller (12+1)", "Luxury Buses (22–50 Seater)"].map(
                  (item) => (
                    <span
                      key={item}
                      className="px-3 py-1 rounded-md bg-slate-900/90 border border-slate-700/60 text-slate-300"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Floating Interactive Booking Widget */}
          <div id="booking-widget" className="lg:col-span-5">
            <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-7 border border-slate-100 relative overflow-hidden">
              {/* Card Header & Tabs */}
              <div className="mb-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-black text-[#0b1325] flex items-center gap-2">
                    <Car className="w-5 h-5 text-[#dc2626]" />
                    <span>Book Your Ride</span>
                  </h3>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-red-50 text-[#dc2626]">
                    Instant Quote
                  </span>
                </div>

                {/* 3 Tabs */}
                <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("airport");
                      setVehicle("Sedan");
                    }}
                    className={`py-2 text-xs font-bold rounded-lg transition-all ${
                      activeTab === "airport"
                        ? "bg-[#dc2626] text-white shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    Airport Transfer
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("outstation");
                      setVehicle("Sedan");
                    }}
                    className={`py-2 text-xs font-bold rounded-lg transition-all ${
                      activeTab === "outstation"
                        ? "bg-[#dc2626] text-white shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    Outstation Cab
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("local");
                      setVehicle("Sedan");
                    }}
                    className={`py-2 text-xs font-bold rounded-lg transition-all ${
                      activeTab === "local"
                        ? "bg-[#dc2626] text-white shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    Local Travel
                  </button>
                </div>
              </div>

              {/* Booking Form */}
              <form onSubmit={handleBookingSubmit} className="space-y-3.5">
                {/* Airport Sub-tabs */}
                {activeTab === "airport" && (
                  <div className="flex items-center gap-2 pb-1">
                    <button
                      type="button"
                      onClick={() => setAirportType("drop")}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                        airportType === "drop"
                          ? "border-[#dc2626] bg-red-50 text-[#dc2626]"
                          : "border-slate-200 text-slate-600"
                      }`}
                    >
                      Bangalore to Airport
                    </button>
                    <button
                      type="button"
                      onClick={() => setAirportType("pickup")}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                        airportType === "pickup"
                          ? "border-[#dc2626] bg-red-50 text-[#dc2626]"
                          : "border-slate-200 text-slate-600"
                      }`}
                    >
                      Airport to Bangalore
                    </button>
                  </div>
                )}

                {/* Pickup Location */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {activeTab === "airport" && airportType === "pickup"
                      ? "Pickup Terminal / Airport"
                      : "Pickup Location in Bangalore"}
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder={
                        activeTab === "airport" && airportType === "pickup"
                          ? "Kempegowda Intl Airport (BLR)"
                          : "Enter Bangalore pickup location"
                      }
                      value={pickupLocation}
                      onChange={(e) => setPickupLocation(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#dc2626] focus:ring-1 focus:ring-[#dc2626] text-slate-800"
                    />
                  </div>
                </div>

                {/* Drop Location */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {activeTab === "airport" && airportType === "drop"
                      ? "Drop Terminal / Airport"
                      : activeTab === "outstation"
                      ? "Destination City / Town"
                      : "Drop Location in Bangalore"}
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder={
                        activeTab === "airport" && airportType === "drop"
                          ? "Kempegowda International Airport (BLR)"
                          : activeTab === "outstation"
                          ? "e.g., Mysore, Coorg, Ooty, Tirupati"
                          : "Enter destination drop point"
                      }
                      value={dropLocation}
                      onChange={(e) => setDropLocation(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#dc2626] focus:ring-1 focus:ring-[#dc2626] text-slate-800"
                    />
                  </div>
                </div>

                {/* Vehicle Selection & Price hint */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Vehicle Type</label>
                    <select
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value)}
                      className="w-full px-2.5 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#dc2626] text-slate-800 bg-white"
                    >
                      {activeTab === "airport" ? (
                        <>
                          <option value="Sedan (₹1,500/-)">Sedan — ₹1,500/-</option>
                          <option value="SUV (₹2,500/-)">SUV — ₹2,500/-</option>
                          <option value="TT / Tempo (₹4,500/-)">TT / Tempo — ₹4,500/-</option>
                        </>
                      ) : (
                        <>
                          <option value="Sedan (₹11/km)">Sedan (₹11/km)</option>
                          <option value="Ertiga (₹15/km)">Ertiga (₹15/km)</option>
                          <option value="Innova Crysta (₹18/km)">Innova Crysta (₹18/km)</option>
                          <option value="Tempo Traveller Non-AC (₹19/km)">TT Non-AC (₹19/km)</option>
                          <option value="Tempo Traveller AC (₹22/km)">TT AC (₹22/km)</option>
                          <option value="Bus (22–50 Seater)">Bus (22–50 Seater)</option>
                        </>
                      )}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Travel Date</label>
                    <div className="relative">
                      <input
                        type="date"
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        className="w-full px-2 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#dc2626] text-slate-800"
                      />
                    </div>
                  </div>
                </div>

                {/* Pricing Guarantee Banner inside form */}
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-[11px] text-slate-600">
                  <span className="font-semibold text-slate-800">
                    {activeTab === "airport"
                      ? "Airport Flat Rates Guaranteed"
                      : "Per Day — 300 KM Standard Package"}
                  </span>
                  <span className="font-bold text-[#dc2626]">
                    {activeTab === "airport" ? "From ₹1,500/-" : "From ₹11/km"}
                  </span>
                </div>

                {/* Submit Action Button */}
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#dc2626] hover:bg-[#b91c1c] text-white text-xs font-extrabold uppercase tracking-wider shadow-lg shadow-red-600/30 transition-all flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Check Availability / Book via WhatsApp</span>
                </button>
              </form>

              {/* Fast Call Help */}
              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span>Need urgent booking assistance?</span>
                <a
                  href={`tel:${businessInfo.primaryPhone}`}
                  className="font-bold text-[#0b1325] hover:text-[#dc2626] flex items-center gap-1"
                >
                  <Phone className="w-3 h-3 text-[#dc2626]" />
                  <span>{businessInfo.primaryPhone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
