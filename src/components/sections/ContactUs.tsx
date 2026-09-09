"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  Clock,
  Car,
  Calendar,
} from "lucide-react";
import { businessInfo, getWhatsAppUrl } from "@/data/travelData";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    serviceType: "Airport Transfer",
    date: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedMsg = `*New Booking / Inquiry from Website:*\n- *Name:* ${formData.name || "Customer"}\n- *Phone:* ${formData.phone || "Not provided"}\n- *Service:* ${formData.serviceType}\n- *Date:* ${formData.date || "Immediate"}\n- *Details:* ${formData.message || "Please provide rates and availability."}`;
    window.open(getWhatsAppUrl(formattedMsg), "_blank");
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-[#dc2626] text-xs font-bold uppercase tracking-wider mb-2.5">
            <Phone className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-[#0b1325] tracking-tight">
            Contact CM Tour&apos;s &amp; Travels
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2.5">
            Book your cab, tempo traveller, or bus anytime. We are ready to assist with airport runs, city trips, and outstation holiday itineraries.
          </p>
        </div>

        {/* Contact Grid: Dark Info Card on Left, Clean Form on Right (matching reference) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Left Column: Dark Card */}
          <div className="lg:col-span-5 bg-[#0b1325] text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <div className="relative z-10 space-y-6">
              <div>
                <span className="text-xs font-bold text-[#ef4444] uppercase tracking-wider">
                  Direct Contact
                </span>
                <h3 className="text-2xl font-black text-white mt-1">
                  CM Tour&apos;s &amp; Travels
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  Bangalore-based travel and transport service provider.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center flex-shrink-0 text-[#ef4444]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-400">Phone Numbers:</div>
                    <div className="text-sm sm:text-base font-bold text-white flex flex-wrap items-center gap-2 mt-0.5">
                      <a href={`tel:${businessInfo.primaryPhone}`} className="hover:text-red-400 transition-colors">
                        {businessInfo.primaryPhone}
                      </a>
                      <span className="text-slate-500">/</span>
                      <a href={`tel:${businessInfo.secondaryPhone}`} className="hover:text-red-400 transition-colors">
                        {businessInfo.secondaryPhone}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center flex-shrink-0 text-[#ef4444]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-400">Email Address:</div>
                    <a
                      href={`mailto:${businessInfo.email}`}
                      className="text-sm font-bold text-white hover:text-red-400 transition-colors mt-0.5 block break-all"
                    >
                      {businessInfo.email}
                    </a>
                  </div>
                </div>

                {/* Location & Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center flex-shrink-0 text-[#ef4444]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-400">Address:</div>
                    <div className="text-xs sm:text-sm font-medium text-slate-200 mt-0.5 leading-relaxed">
                      {businessInfo.address}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Quick Action Buttons */}
            <div className="relative z-10 pt-8 mt-8 border-t border-slate-800 space-y-2.5">
              <a
                href={`tel:${businessInfo.primaryPhone}`}
                className="w-full py-3 rounded-xl bg-[#dc2626] hover:bg-[#b91c1c] text-white text-xs font-extrabold uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-lg shadow-red-600/30 transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now ({businessInfo.primaryPhone})</span>
              </a>

              <a
                href={getWhatsAppUrl("Hello CM Tour's & Travels, I want to book a trip.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-[#25d366] hover:bg-[#1eb956] text-white text-xs font-extrabold uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-lg shadow-green-600/20 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Form */}
          <div className="lg:col-span-7 bg-slate-50 rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-[#dc2626] uppercase tracking-wider">
                Send an Enquiry
              </span>
              <h3 className="text-2xl font-black text-[#0b1325] mt-1 mb-2">
                Book Your Ride or Request a Quote
              </h3>
              <p className="text-xs text-slate-600 mb-6">
                Fill in your details below and we will confirm your vehicle availability immediately.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:border-[#dc2626]"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 98XXXXXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:border-[#dc2626]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Service Type */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Select Service</label>
                    <select
                      value={formData.serviceType}
                      onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:border-[#dc2626]"
                    >
                      <option value="Airport Pickup & Drop (From ₹1,500/-)">Airport Pickup &amp; Drop</option>
                      <option value="Outstation Cab Service (₹11/km - 300KM)">Outstation Cab Service</option>
                      <option value="Local Cab Service">Local Cab Service</option>
                      <option value="Sedan Rental (4+1)">Sedan Rental</option>
                      <option value="SUV / Innova Crysta Rental">SUV / Innova Crysta Rental</option>
                      <option value="Ertiga MPV Rental">Ertiga MPV Rental</option>
                      <option value="Tempo Traveller Rental (12+1)">Tempo Traveller Rental</option>
                      <option value="Bus Rental (22 to 50 Seater)">Bus Rental (22 to 50 Seater)</option>
                      <option value="Per-Day Vehicle Rental">Per-Day Vehicle Rental</option>
                      <option value="Group & Corporate Travel">Group &amp; Corporate Travel</option>
                    </select>
                  </div>

                  {/* Travel Date */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Travel Date</label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:border-[#dc2626]"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Travel Details / Route</label>
                  <textarea
                    rows={3}
                    placeholder="Enter pickup point, destination, passenger count, or any special requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:border-[#dc2626]"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#dc2626] hover:bg-[#b91c1c] text-white text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-red-600/30 transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry via WhatsApp</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Embedded Google Maps Section (Bright Way School Road, Doddagowdanapalya, Bangalore – 560061) */}
        <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-md">
          <div className="bg-slate-100 px-6 py-3 border-b border-slate-200 flex items-center justify-between text-xs text-slate-700">
            <div className="flex items-center gap-2 font-bold">
              <MapPin className="w-4 h-4 text-[#dc2626]" />
              <span>Location: Bright Way School Road, Doddagowdanapalya, Bangalore – 560061</span>
            </div>
            <a
              href={businessInfo.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#dc2626] font-bold hover:underline"
            >
              Open in Google Maps →
            </a>
          </div>
          <div className="w-full h-72 sm:h-80 bg-slate-200">
            <iframe
              title="CM Tour's & Travels Office Location Doddagowdanapalya Bangalore"
              src="https://maps.google.com/maps?q=Bright+Way+School+Road,+Doddagowdanapalya,+Bangalore+560061&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
