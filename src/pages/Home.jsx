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

export default function Home() {
  // Shared triggers for precise component orchestration
  const heroTriggerRef = useRef(null);
  const nextSectionTriggerRef = useRef(null);

  return (
    <main className="bg-[#0c0a09] text-white">
      {/* 1. HERO SECTION (Pinned 250vh Scroll Container) */}
      <section ref={heroTriggerRef} className="relative h-[250vh]">
        <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden">
          <Navbar />
          <HeroSection />
          {/* Scroll-Tight Marquee tied directly to the Hero Container */}
          <Marquee triggerRef={heroTriggerRef} />
        </div>
      </section>

      {/* 2. SECOND SECTION: 3D Object & Image Reveal (Pinned 250vh Scroll Container) */}
      <section ref={nextSectionTriggerRef} className="relative">
        <InteractiveScrollSection triggerRef={nextSectionTriggerRef} />
      </section>

      {/* 3. THIRD SECTION: "HOW WE WORKS" PROCESS (Animates seamlessly after section 2) */}
      <HowWeWorkSection />

      {/* 4. FOURTH SECTION: "OUR SERVICES" (Animates seamlessly after section 3) */}
      <OurServicesSection />

      <ServiceListSection />

      <ResultsSection />

      <OurTeamSection />

      <FeedbackSection />

      <WorkWithSection />

      <AngledBannerScrollSection />

      {/* <ConnectWithUs /> */}

      <Footer />
    </main>
  );
}