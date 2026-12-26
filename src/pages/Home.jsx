import Hero from "../components/sections/Hero";
import MarqueeStrip from "../components/sections/MarqueeStrip";
import GrowthOrbit from "../components/sections/GrowthOrbit";
import ServicesGrid from "../components/sections/ServicesGrid";
import ServiceStack from "../components/sections/ServiceStack";
import ResultsShowcase from "../components/sections/ResultsShowcase";
import FounderSpotlight from "../components/sections/FounderSpotlight";
import WhyUs from "../components/sections/WhyUs";
import Testimonials from "../components/sections/Testimonials";
import GrowthFinder from "../components/sections/GrowthFinder";
import CTASection from "../components/sections/CTASection";
import PageTransition from "../components/layout/PageTransition";
import Seo from "../components/Seo";

export default function Home() {
  return (
    <PageTransition>
      <Seo
        title="Digital Marketing & Growth Agency"
        description="Novarav is a full-service digital agency crafting brand, web and performance marketing strategies that turn attention into growth. Led by Dhruv Verma."
        path="/"
      />
      <Hero />
      <MarqueeStrip />
      <GrowthOrbit />
      <ServicesGrid />
      <ServiceStack />
      <ResultsShowcase />
      <FounderSpotlight />
      <WhyUs />
      <Testimonials />
      <GrowthFinder />
      <CTASection />
    </PageTransition>
  );
}
