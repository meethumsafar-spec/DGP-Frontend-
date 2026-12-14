// src/components/hero/HeroGaze.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { useMousePosition } from '../../hooks/useMousePosition';
import { useGazeZone } from '../../hooks/useGazeZone';
import { HERO_CONFIG } from './hero.config';
import HumanModel from './HumanModel';
import GazeCard from './GazeCard';

const HeroGaze = () => {
  const { x, y } = useMousePosition();
  const activeZone = useGazeZone(x, y);
  const activeZoneData = activeZone !== 'CENTER' ? HERO_CONFIG.zones[activeZone] : null;

  return (
    <section className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-gradient-to-r from-[#f98e4a] via-[#fce5d4] to-[#f98e4a] max-md:min-h-[560px]">
      
      {/* 1. TOP BAR */}
      <nav className="absolute top-0 left-0 w-full flex justify-end items-center px-6 md:px-10 py-6 z-50">
        {/* <button className="bg-orange-500 text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-orange-600 transition-colors shadow-lg">
          LET'S GROW OUR BUSINESS
        </button> */}
      </nav>

      {/* 2. BACKGROUND TEXT */}
      <motion.div 
        className="absolute top-[13%] left-0 z-0 flex w-full justify-center px-3 pointer-events-none select-none sm:px-4 md:px-12 max-md:top-[12%]"
        animate={{ x: x * -20, y: y * -20 }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      >
        <h1 className="w-full max-w-full text-center text-[clamp(2.35rem,9vw,3.5rem)] font-black uppercase leading-[0.9] tracking-tighter text-orange-500/80 sm:text-7xl md:text-8xl lg:text-[9vw]">
          BEYOND MARKETING
        </h1>
      </motion.div>

      {/* 3. HUMAN MODEL (With activeZone passed back in) */}
      <div className="absolute inset-0 flex items-end justify-center pb-0 z-10">
        <HumanModel activeZone={activeZone} /> 
      </div>

      {/* 4. FLOATING CARDS */}
      <div className="absolute inset-0 z-30 pointer-events-none">
        <GazeCard zoneData={activeZoneData} />
      </div>

      {/* 5. BOTTOM LEFT TEXT */}
      <div className="absolute bottom-8 left-4 z-40 max-w-[min(26rem,calc(100%-2rem))] pointer-events-auto md:bottom-16 md:left-16 max-md:bottom-5">
        <h2 className="mb-4 text-base font-light leading-relaxed tracking-wide text-gray-800 sm:text-lg md:mb-6 md:text-xl">
          Your digital marketing partner for building brands creating connections and driving growth
        </h2>
        <a href="/contact-us" className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-xs font-bold text-white shadow-lg transition-colors hover:bg-orange-600 sm:px-6 md:px-8 md:py-4 md:text-sm">
          LET'S GROW TOGETHER ↗
        </a>
      </div>

      {/* 6. RIGHT SIDE TEXT */}
      <motion.div 
        className="absolute right-[5%] top-[45%] z-20 hidden max-w-xs text-right pointer-events-none md:right-[10%] md:block"
        animate={{ opacity: activeZone === 'CENTER' ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-gray-900 font-light tracking-wide text-base md:text-lg leading-relaxed">
          A digital marketing agency built for brands that dare to stand out
        </p>
      </motion.div>

      {/* 7. SCROLL DOWN INDICATOR */}
      <div className="absolute bottom-8 right-4 z-40 flex origin-right rotate-90 items-center gap-2 text-[9px] font-bold tracking-widest text-orange-600 md:bottom-16 md:right-10 md:gap-4 md:text-xs">
        SCROLL DOWN 
        <span className="text-lg">→</span>
      </div>

    </section>
  );
};

export default HeroGaze;
