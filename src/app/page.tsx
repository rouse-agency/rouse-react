import BlurGradient from "@/components/layout/BlurGradient";
import Hero from "@/components/sections/Hero";
import Testimonials from "@/components/sections/Testimonials";
import LogoTicker from "@/components/sections/LogoTicker";
import WhyUs from "@/components/sections/WhyUs";
import PortfolioSticky from "@/components/sections/PortfolioSticky";
import Industries from "@/components/sections/Industries";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Faq from "@/components/sections/Faq";
import Pricing from "@/components/sections/Pricing";
import CtaSection from "@/components/sections/CtaSection";

export default function HomePage() {
  return (
    <>
      <BlurGradient />
      <Hero />
      <Testimonials />
      <LogoTicker />
      <WhyUs />
      <PortfolioSticky />
      <Industries />
      <Services />
      <Process />
      <Faq />
      <Pricing />
      <CtaSection />
    </>
  );
}
