import { motion } from "motion/react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/Hero";
import InteractiveScrollSection from "../components/InteractiveScrollSection";
import HowWeWorkSection from "../components/HowWeWorkSection"; // Imported
import OurServicesSection from "../components/OurServicesSection";
import { useRef } from "react";
import Marquee from "../components/Marquee";
import ServiceListSection from "../components/ServiceListSection";
import ResultsSection from "../components/ResultsSection";
import OurTeamSection from "../components/OurTeamSection";
import FeedbackSection from "../components/FeedbackSection";
import AngledBannerScrollSection from "../components/AngledBannerScrollSection";
import { ConnectWithUs } from "../components/ConnectWithUs";
import Footer from "../components/Footer";
import WorkWithSection from "../components/WorkWithSection";
import HeroSection_1 from "../components/hero/HeroSection_1";
import HeroSection_2 from "../components/hero/HeroSection_2";
import HeroSection_3 from "../components/hero/HeroSection_3";
import ServicesSection from "../components/ServicesSection";
import TeamsSection from "../components/TeamsSection";
import DigitalOrbitSection from "../components/DigitalOrbitSection";
import BusinessModelSection from "../components/BusinessModelSection";
import HeroContainer from "../components/hero/HeroContainer";
import TopIndustries from "../components/TopIndustries";
import PortfolioSection from "../components/PortfolioSection";
import GeoAeoHomeHighlight from "../components/GeoAeoHomeHighlight";
import HeroGaze from "../components/heros/HeroGaze";
export default function Home() {
  // Shared triggers for precise component orchestration
  const heroTriggerRef = useRef(null);
  const nextSectionTriggerRef = useRef(null);

  return (
    <main className="bg-[#0c0a09] text-white">
      {/* 1. HERO SECTION (Pinned 250vh Scroll Container) */}
      <section ref={heroTriggerRef} className="relative h-[100svh]">
        <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden">
          <Navbar theme="white" />
          {/* <HeroContainer />  */}
           <HeroGaze />
        </div>
      </section>


      {/* 2. SECOND SECTION: 3D Object & Image Reveal (Pinned 250vh Scroll Container) */}
      <section ref={nextSectionTriggerRef} className="relative">
        {/* <InteractiveScrollSection triggerRef={nextSectionTriggerRef} /> */}
        <DigitalOrbitSection triggerRef={nextSectionTriggerRef} />
      </section>

      <GeoAeoHomeHighlight />

      
      {/* 3. THIRD SECTION: "HOW WE WORKS" PROCESS (Animates seamlessly after section 2) */}
      <HowWeWorkSection />



      {/* 4. FOURTH SECTION: "OUR SERVICES" (Animates seamlessly after section 3) */}
      {/* <OurServicesSection /> */}
      {/* <ServicesSection /> */}

      <PortfolioSection />

       {/* <HeroGaze />  */}
      <TopIndustries />

      <ServiceListSection />

      <ResultsSection />

      <BusinessModelSection />

      {/* <OurTeamSection /> */}
      {/* <TeamsSection /> */}

      <FeedbackSection />

      <WorkWithSection />

      <AngledBannerScrollSection />

      {/* <ConnectWithUs /> */}

      <Footer />
    </main>
  );
}
