import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileBottomBar from "@/components/ui/MobileBottomBar";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import { businessInfo } from "@/data/travelData";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "CM Tour's & Travels | Reliable Travel & Transport Services in Bangalore",
  description:
    "CM Tour's & Travels offers reliable travel and transport services in Bangalore. Airport pickup & drop starting from ₹1,500/-, local cab service, outstation cabs from ₹11/km (Per Day 300 KM), Tempo Traveller and luxury bus rental.",
  keywords: [
    "Travel Agency in Bangalore",
    "Tour and Travels in Bangalore",
    "Cab Service in Bangalore",
    "Car Rental Bangalore",
    "Airport Taxi Bangalore",
    "Airport Pickup and Drop Bangalore",
    "Outstation Cab Bangalore",
    "Tempo Traveller Bangalore",
    "Bus Rental Bangalore",
    "Innova Crysta Rental Bangalore",
    "Local Cab Bangalore",
    "Vehicle Rental Bangalore",
    "CM Tour's & Travels",
  ],
  authors: [{ name: "CM Tour's & Travels" }],
  robots: "index, follow",
  openGraph: {
    title: "CM Tour's & Travels — Bangalore's Trusted Travel & Transport",
    description:
      "Airport transfers from ₹1,500/-, Outstation rentals from ₹11/km. Sedans, SUVs, Innova Crysta, Tempo Travellers & Luxury Buses in Bangalore.",
    type: "website",
    locale: "en_IN",
    siteName: "CM Tour's & Travels",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": businessInfo.name,
    "image": "/images/hero-banner.jpg",
    "telephone": businessInfo.primaryPhone,
    "email": businessInfo.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Bright Way School Road, Doddagowdanapalya",
      "addressLocality": "Bangalore",
      "addressRegion": "Karnataka",
      "postalCode": "560061",
      "addressCountry": "IN",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "12.8954",
      "longitude": "77.5255",
    },
    "priceRange": "₹₹",
    "areaServed": "Bangalore and South India",
    "description":
      "Reliable travel and transport services in Bangalore for airport transfers, local city cabs, outstation journeys, and group transportation.",
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-[#f8fafc] text-[#0f172a] selection:bg-red-500 selection:text-white">
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <MobileBottomBar />
      </body>
    </html>
  );
}
