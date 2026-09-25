import React from 'react';
import { motion } from 'framer-motion';
import DGP_LOGO from '../assets/logo.png';
import Video_1 from '../assets/videos/Video-2.mp4';

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1.0] } 
  }
};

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

const lineExpand = {
  hidden: { scaleX: 0, originX: 0 },
  visible: { 
    scaleX: 1,
    transition: { duration: 0.8, ease: "circOut", delay: 0.5 } 
  }
};

export default function HeroSection_4() {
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

      {/* ================= TOP HEADER NAVBAR ================= */}
      {/* <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-30 w-full max-w-7xl mx-auto px-6 pt-6 md:pt-8 pb-4 flex items-center justify-between pointer-events-auto"
      >

        <div className="flex items-center space-x-2.5 cursor-pointer">
          <img 
            src={DGP_LOGO} 
            alt="Digital Growth Partner" 
            className="h-8 md:h-10 w-auto object-contain"
          />
        </div>

        <nav className="hidden md:flex items-center space-x-8 px-8 py-2 rounded-full bg-white/50 backdrop-blur-md border border-white/80 text-xs font-bold text-gray-900 shadow-sm">
          {['Home', 'About', 'Services', 'Work', 'Contact'].map((item) => (
            <motion.a 
              key={item}
              href={`#${item.toLowerCase()}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hover:text-orange-600 transition-colors inline-block"
            >
              {item}
            </motion.a>
          ))}
        </nav>

        <motion.button 
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          className="px-6 py-2.5 rounded-full bg-white/70 backdrop-blur-md border border-white text-xs font-black tracking-wider text-black uppercase hover:bg-white transition-all shadow-sm"
        >
          LET'S GROW OUR BUSINESS
        </motion.button>
      </motion.header> */}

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

        {/* CONNECTED ORANGE BUTTON & LINE */}
        <motion.div 
          variants={fadeInUp}
          className="relative flex items-center w-full pt-2"
        >
          {/* Left Orange Anchor Dot */}
          <motion.span 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 300 }}
            className="w-2.5 h-2.5 rounded-full bg-[#ff5c00] shrink-0 mr-1.5 z-10" 
          />
          
          {/* Connect with Us Pill Button */}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative z-10 bg-[#ff5c00] hover:bg-[#e05200] text-white font-semibold text-xs px-6 py-2 rounded-xl shadow-md whitespace-nowrap transition-colors"
          >
            Connect with us
          </motion.button>

          {/* Full-width Animated Orange Connecting Line */}
          <motion.div 
            variants={lineExpand}
            className="h-[2px] bg-[#ff5c00] w-full z-0 origin-left" 
          />
        </motion.div>

      </motion.div>

    </div>
  );
}