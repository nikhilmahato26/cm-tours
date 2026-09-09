export interface BusinessInfo {
  name: string;
  tagline: string;
  phones: string[];
  primaryPhone: string;
  secondaryPhone: string;
  email: string;
  location: string;
  address: string;
  mapsUrl: string;
}

export const businessInfo: BusinessInfo = {
  name: "CM Tour's & Travels",
  tagline: "Reliable Travel & Transport Services in Bangalore",
  phones: ["8310593065", "7259552391"],
  primaryPhone: "8310593065",
  secondaryPhone: "7259552391",
  email: "toursandtravelscm@gmail.com",
  location: "Bangalore, Karnataka",
  address: "Bright Way School Road, Doddagowdanapalya, Bangalore – 560061",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Bright+Way+School+Road+Doddagowdanapalya+Bangalore+560061",
};

export const getWhatsAppUrl = (message?: string) => {
  const defaultMsg = "Hello CM Tour's & Travels, I would like to enquire about vehicle rental/travel services.";
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/91${businessInfo.primaryPhone}?text=${text}`;
};

export interface AirportPricing {
  category: string;
  price: string;
  capacity: string;
  description: string;
  image: string;
  popular?: boolean;
}

export const airportPricingList: AirportPricing[] = [
  {
    category: "Sedan",
    price: "₹1,500/-",
    capacity: "4+1 Seater",
    description: "Affordable, comfortable airport pickup & drop with ample boot space for luggage.",
    image: "/images/sedan.jpg",
    popular: true,
  },
  {
    category: "SUV",
    price: "₹2,500/-",
    capacity: "6+1 Seater",
    description: "Spacious luxury SUV travel, perfect for families and airport commuters with large bags.",
    image: "/images/innova.jpg",
  },
  {
    category: "TT / Tempo Traveller",
    price: "₹4,500/-",
    capacity: "12+1 Seater",
    description: "Premium group airport transfers with push-back seats and dedicated luggage carrier.",
    image: "/images/tempo.jpg",
  },
];

export interface OutstationPricing {
  vehicle: string;
  category: "Sedan" | "SUV" | "MPV" | "Tempo Traveller" | "Bus";
  rate: string;
  packageNote: string;
  capacity?: string;
  image: string;
  features: string[];
}

export const outstationPricingList: OutstationPricing[] = [
  {
    vehicle: "Sedan",
    category: "Sedan",
    rate: "₹11/km",
    packageNote: "Per Day — 300 KM",
    capacity: "4+1 Seater",
    image: "/images/sedan.jpg",
    features: ["AC / Clean Cab", "4+1 Seater", "Comfortable Seating", "Luggage Boot Space"],
  },
  {
    vehicle: "Ertiga",
    category: "MPV",
    rate: "₹15/km",
    packageNote: "Per Day — 300 KM",
    capacity: "5+1 / 6+1 Seater",
    image: "/images/ertiga.jpg",
    features: ["Spacious MPV", "Dual AC", "Flexible Seating", "Comfortable for Family"],
  },
  {
    vehicle: "Innova Crysta",
    category: "SUV",
    rate: "₹18/km",
    packageNote: "Per Day — 300 KM",
    capacity: "6+1 Seater",
    image: "/images/innova.jpg",
    features: ["Premium Luxury Ride", "Captain Seats", "Powerful Climate Control", "Ample Luggage"],
  },
  {
    vehicle: "Tempo Traveller — Non AC",
    category: "Tempo Traveller",
    rate: "₹19/km",
    packageNote: "Per Day — 300 KM",
    capacity: "12+1 Seater",
    image: "/images/tempo.jpg",
    features: ["Economical Group Travel", "12+1 Seater", "Overhead Luggage Rack", "Spacious Interior"],
  },
  {
    vehicle: "Tempo Traveller — AC",
    category: "Tempo Traveller",
    rate: "₹22/km",
    packageNote: "Per Day — 300 KM",
    capacity: "12+1 Seater",
    image: "/images/tempo.jpg",
    features: ["Full Climate Control", "Pushback Seats", "Individual AC Vents", "Premium Sound System"],
  },
];

export interface FleetItem {
  id: string;
  name: string;
  category: "Sedan" | "SUV" | "MPV" | "Tempo Traveller" | "Bus";
  capacity: string;
  rateDisplay: string;
  description: string;
  image: string;
  features: string[];
}

export const fleetList: FleetItem[] = [
  {
    id: "sedan",
    name: "Sedan (Dzire / Etios)",
    category: "Sedan",
    capacity: "4+1 Seater",
    rateDisplay: "₹11/km (Per Day 300 KM)",
    description: "Compact, fuel-efficient, and comfortable ride ideal for airport trips, daily office transit, and local city travel in Bangalore.",
    image: "/images/sedan.jpg",
    features: ["4+1 Seater", "Full AC", "Clean Sanitized Interiors", "Spacious Boot Space"],
  },
  {
    id: "ertiga",
    name: "Maruti Ertiga MPV",
    category: "MPV",
    capacity: "5+1 / 6+1 Seater",
    rateDisplay: "₹15/km (Per Day 300 KM)",
    description: "Versatile and family-friendly MPV that delivers maximum legroom, dual air conditioning, and a smooth journey on city roads and highways.",
    image: "/images/ertiga.jpg",
    features: ["5+1 / 6+1 Seater", "Dual AC", "Foldable 3rd Row", "Luggage Carrier Available"],
  },
  {
    id: "innova",
    name: "Innova Crysta Luxury SUV",
    category: "SUV",
    capacity: "6+1 Seater",
    rateDisplay: "₹18/km (Per Day 300 KM)",
    description: "The gold standard of highway cruising in India. Superior comfort, plush reclining seats, and unmatched suspension for family and executive travel.",
    image: "/images/innova.jpg",
    features: ["6+1 Seater", "Rear AC Controls", "Premium Reclining Seats", "Smooth Highway Comfort"],
  },
  {
    id: "tempo-non-ac",
    name: "Tempo Traveller (Non-AC)",
    category: "Tempo Traveller",
    capacity: "12+1 Seater",
    rateDisplay: "₹19/km (Per Day 300 KM)",
    description: "Cost-effective group travel solution for pilgrimage trips, local group outings, and economical outstation journeys with luggage carrier.",
    image: "/images/tempo.jpg",
    features: ["12+1 Seater", "Wide Gangway", "Rooftop Luggage Carrier", "Curtains & Audio System"],
  },
  {
    id: "tempo-ac",
    name: "Tempo Traveller (AC)",
    category: "Tempo Traveller",
    capacity: "12+1 Seater",
    rateDisplay: "₹22/km (Per Day 300 KM)",
    description: "Luxury group traveler equipped with chilled air-conditioning, individual blower vents, push-back executive seating, and LED reading lights.",
    image: "/images/tempo.jpg",
    features: ["12+1 Seater", "Chilled AC Vents", "Push-back Reclining Seats", "Audio & Video System"],
  },
  {
    id: "luxury-bus-22",
    name: "Mini Bus Coach",
    category: "Bus",
    capacity: "22 Seater / 33 Seater",
    rateDisplay: "Custom Quote on Request",
    description: "Spacious medium-capacity coaches ideal for corporate team offsites, wedding guest transport, school picnics, and regional group tours.",
    image: "/images/bus.jpg",
    features: ["22 / 33 Seater Options", "AC & Non-AC Options", "Air Suspension", "Mic & Audio Setup"],
  },
  {
    id: "luxury-bus-50",
    name: "Luxury Coach Bus",
    category: "Bus",
    capacity: "45 Seater / 50 Seater",
    rateDisplay: "Custom Quote on Request",
    description: "High-deck luxury tourist bus for large events, college excursions, grand weddings, and major corporate outings across South India.",
    image: "/images/bus.jpg",
    features: ["45 / 50 Seater Options", "High Deck Panoramic View", "Under-belly Luggage Bins", "Comfortable Reclining Seats"],
  },
  {
    id: "airport-special",
    name: "Airport Executive Transfer",
    category: "Sedan",
    capacity: "4+1 Seater",
    rateDisplay: "Flat ₹1,500/- Airport Drop/Pickup",
    description: "Punctual, dedicated airport taxi service from anywhere in Bangalore directly to Kempegowda International Airport (BLR) with doorstep pickup.",
    image: "/images/airport-car.jpg",
    features: ["Flat Airport Rate", "Flight Timing Assistance", "Courteous Chauffeur", "Zero Hidden Charges"],
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  iconName: string;
  tag: string;
  badge?: string;
}

export const servicesList: ServiceItem[] = [
  {
    id: "airport",
    title: "Airport Pickup & Drop",
    shortDesc: "Punctual BLR airport transfers starting from ₹1,500/- with polite drivers and door-to-door convenience.",
    iconName: "Plane",
    tag: "Airport",
    badge: "From ₹1,500",
  },
  {
    id: "local",
    title: "Local Cab Service",
    shortDesc: "Seamless city travel across Bangalore for shopping, hospital visits, railway station drops, and sightseeing.",
    iconName: "Compass",
    tag: "City Travel",
  },
  {
    id: "outstation",
    title: "Outstation Cab Service",
    shortDesc: "Comfortable intercity trips across Karnataka, Tamil Nadu, and Kerala at transparent per-day rates.",
    iconName: "Navigation",
    tag: "Intercity",
    badge: "₹11/km",
  },
  {
    id: "sedan",
    title: "Sedan Rental",
    shortDesc: "Well-maintained Dzire and Etios sedans for personal, couple, and business travel with comfortable AC.",
    iconName: "Car",
    tag: "4+1 Seater",
  },
  {
    id: "suv",
    title: "SUV Rental",
    shortDesc: "Powerful SUVs including Innova Crysta offering superior legroom and smooth suspension for long rides.",
    iconName: "Shield",
    tag: "6+1 Seater",
  },
  {
    id: "mpv",
    title: "MPV Rental",
    shortDesc: "Maruti Ertiga and MPV options engineered for family excursions with versatile luggage capacity.",
    iconName: "Users",
    tag: "5+1 / 6+1 Seater",
  },
  {
    id: "tempo",
    title: "Tempo Traveller Rental",
    shortDesc: "12+1 Seater AC and Non-AC Force Tempo Travellers tailored for pilgrimage, family events, and weekend getaways.",
    iconName: "Bus",
    tag: "12+1 Seater",
  },
  {
    id: "bus",
    title: "Bus Rental",
    shortDesc: "22, 33, 45, and 50-seater tourist buses with comfortable high-deck seats for weddings, schools, and corporate trips.",
    iconName: "Building",
    tag: "22–50 Seater",
  },
];

export const whyChooseList = [
  {
    title: "Reliable Transportation",
    description: "Committed to on-time pickups and smooth transit across all Bangalore routes and outstation destinations.",
    icon: "Clock",
  },
  {
    title: "Comfortable Vehicles",
    description: "Every car, SUV, tempo traveller, and bus is well-maintained, clean, and mechanically sound.",
    icon: "ShieldCheck",
  },
  {
    title: "Wide Range of Vehicles",
    description: "Diverse fleet from 4+1 sedans to 50-seater luxury buses to cater to every group size and journey type.",
    icon: "CarFront",
  },
  {
    title: "Local & Outstation Service",
    description: "Flexible packages whether you are navigating Bangalore city traffic or driving to Mysore, Coorg, or Ooty.",
    icon: "MapPinned",
  },
  {
    title: "Airport Pickup & Drop",
    description: "Fixed transparent pricing to and from Kempegowda International AirportBLR starting at just ₹1,500/-.",
    icon: "PlaneTakeoff",
  },
  {
    title: "Family & Group Travel",
    description: "Customized travel solutions for weddings, family vacations, corporate offsites, and religious pilgrimages.",
    icon: "Users2",
  },
  {
    title: "AC & Non-AC Options",
    description: "Multiple budget-friendly options available across Tempo Travellers and group coaches to suit your preference.",
    icon: "Wind",
  },
  {
    title: "Easy Booking",
    description: "Instant booking via direct phone call or quick WhatsApp messaging with immediate confirmation.",
    icon: "CheckCircle2",
  },
  {
    title: "Professional Service",
    description: "Experienced, polite drivers familiar with Bangalore city traffic and major South Indian highway corridors.",
    icon: "Award",
  },
  {
    title: "Convenient Travel Solutions",
    description: "Door-to-door pickup and tailored itineraries to ensure a hassle-free travel experience from start to finish.",
    icon: "Smile",
  },
];

export const galleryItems = [
  {
    title: "Bangalore Airport Transfers",
    location: "BLR International Airport",
    image: "/images/gallery-1.jpg",
    tag: "Airport Service",
  },
  {
    title: "Nandi Hills Day Excursions",
    location: "Chikkaballapur, Karnataka",
    image: "/images/gallery-2.jpg",
    tag: "Weekend Getaway",
  },
  {
    title: "Mysore Heritage Tours",
    location: "Mysuru, Karnataka",
    image: "/images/gallery-3.jpg",
    tag: "Outstation Trip",
  },
  {
    title: "Coorg Plantation Road Trips",
    location: "Kodagu, Western Ghats",
    image: "/images/gallery-4.jpg",
    tag: "Hill Station Tour",
  },
  {
    title: "Family & Group Vacation Travel",
    location: "South India Journeys",
    image: "/images/gallery-5.jpg",
    tag: "Group Transport",
  },
  {
    title: "Bangalore City Commute",
    location: "Electronic City & Outer Ring Road",
    image: "/images/gallery-6.jpg",
    tag: "Local Cab Service",
  },
];

export const faqList = [
  {
    question: "What are your Bangalore airport transfer rates?",
    answer: "Our fixed airport transfer rates are: Sedan at ₹1,500/-, SUV at ₹2,500/-, and Tempo Traveller (TT) at ₹4,500/-. These apply for both airport pickup and airport drop in Bangalore.",
  },
  {
    question: "How is the local and outstation pricing calculated?",
    answer: "Our local and outstation rentals operate on a 'Per Day — 300 KM' minimum package. Rates start at ₹11/km for Sedan, ₹15/km for Ertiga, ₹18/km for Innova Crysta, ₹19/km for Tempo Traveller Non-AC, and ₹22/km for Tempo Traveller AC.",
  },
  {
    question: "What seating capacity options are available in your fleet?",
    answer: "We offer an extensive range of capacities: 4+1 Seater (Sedan), 5+1 and 6+1 Seater (Ertiga & Innova Crysta), 12+1 Seater (Tempo Traveller), and 22 Seater, 33 Seater, 45 Seater, and 50 Seater (Mini Buses and Luxury Tourist Coaches).",
  },
  {
    question: "How do I book a cab or tempo traveller with CM Tour's & Travels?",
    answer: "Booking is simple and fast! You can call us directly on 8310593065 or 7259552391, or send us a WhatsApp message through the website with your pickup point, destination, date, and preferred vehicle.",
  },
  {
    question: "Do you have both AC and Non-AC options?",
    answer: "Yes, we provide both AC and Non-AC options for our group travel vehicles like the Tempo Traveller (₹19/km Non-AC and ₹22/km AC) and coach buses.",
  },
];
