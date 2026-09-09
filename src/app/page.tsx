import Hero from "@/components/sections/Hero";
import AirportSpotlight from "@/components/sections/AirportSpotlight";
import Services from "@/components/sections/Services";
import Fleet from "@/components/sections/Fleet";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Gallery from "@/components/sections/Gallery";
import FeatureBanner from "@/components/sections/FeatureBanner";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import AboutUs from "@/components/sections/AboutUs";
import ContactUs from "@/components/sections/ContactUs";
import CTABanner from "@/components/sections/CTABanner";

export default function Home() {
  return (
    <>
      <Hero />
      <AirportSpotlight />
      <Services />
      <Fleet />
      <WhyChooseUs />
      <Gallery />
      <FeatureBanner />
      <Pricing />
      <FAQ />
      <AboutUs />
      <ContactUs />
      <CTABanner />
    </>
  );
}
