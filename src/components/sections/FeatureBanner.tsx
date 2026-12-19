import { Plane, Navigation, Users, PhoneCall } from "lucide-react";
import { businessInfo } from "@/data/travelData";

export default function FeatureBanner() {
  const highlights = [
    {
      icon: <Plane className="w-7 h-7 text-white" />,
      title: "Airport Pickup & Drop",
      subtitle: "Sedan ₹1,500 | SUV ₹2,500 | TT ₹4,500",
    },
    {
      icon: <Navigation className="w-7 h-7 text-white" />,
      title: "Per Day — 300 KM",
      subtitle: "Sedan ₹13/km | Ertiga ₹16/km | Innova ₹18/km",
    },
    {
      icon: <Users className="w-7 h-7 text-white" />,
      title: "4 to 50 Seater Fleet",
      subtitle: "Sedan, SUV, MPV, TT & Coaches",
    },
    {
      icon: <PhoneCall className="w-7 h-7 text-white" />,
      title: "Direct Phone Booking",
      subtitle: `${businessInfo.primaryPhone} / ${businessInfo.secondaryPhone}`,
    },
  ];

  return (
    <section className="bg-[#dc2626] text-white py-10 relative overflow-hidden shadow-inner">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((item, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center flex-shrink-0 border border-white/20">
                {item.icon}
              </div>
              <div>
                <h4 className="text-base font-black tracking-tight leading-tight">
                  {item.title}
                </h4>
                <p className="text-xs text-red-100/90 font-medium mt-1">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
