import React from 'react';
import { motion } from 'framer-motion';
import Video_1 from '../../assets/videos/video-2.mp4';
import LineButton, { fadeInUp } from '../LineButton';

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1
    }
  }
};

export default function HeroSection_1() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#e5e7eb] text-black font-sans select-none flex flex-col justify-between">
      
      {/* Background Video Layer */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          webkit-playsinline="true"
          preload="auto"
          className="w-full h-full object-cover opacity-100"
        >
          <source src={Video_1} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* ================= HERO CONTENT SECTION ================= */}
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 pb-12 md:pb-16 pointer-events-auto mt-auto"
      >
        
        {/* SINGLE INLINE CONTAINER FOR EXACT FLOW */}
        <div className="w-full mb-6 text-left">
          
          {/* First Line Heading */}
          <motion.span 
            variants={fadeInUp}
            className="block text-5xl sm:text-6xl md:text-7xl lg:text-[76px] font-black text-black tracking-tight leading-none mb-1"
          >
            Digital Marketing
          </motion.span>

          {/* Second Line: "Agency" + Paragraph Flowing Inline Beside It */}
          <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-8 pt-2">
            <motion.span 
              variants={fadeInUp}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[76px] font-black text-black tracking-tight leading-none"
            >
              Agency
            </motion.span>

            {/* Paragraph Text Positioned Right Beside "Agency" */}
            <motion.p 
              variants={fadeInUp}
              className="max-w-md text-black text-xs md:text-[13px] font-bold leading-relaxed tracking-tight"
            >
              Transform your online presence with a Digital Growth Partner! We use new ways to enhance your brand through our professional Web Design & Development Service your brand, engage your audience, and achieve measurable outcomes. Let's start your journey to digital success!
            </motion.p>
          </div>

        </div>

        <LineButton />

      </motion.div>

    </div>
  );
}