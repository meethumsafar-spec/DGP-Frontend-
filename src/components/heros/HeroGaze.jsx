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
    <section className="relative w-full h-screen overflow-hidden bg-gradient-to-r from-[#f98e4a] via-[#fce5d4] to-[#f98e4a]">
      
      {/* 1. TOP BAR */}
      <nav className="absolute top-0 left-0 w-full flex justify-end items-center px-6 md:px-10 py-6 z-50">
        {/* <button className="bg-orange-500 text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-orange-600 transition-colors shadow-lg">
          LET'S GROW OUR BUSINESS
        </button> */}
      </nav>

      {/* 2. BACKGROUND TEXT */}
      <motion.div 
        className="absolute top-[12%] left-0 w-full flex justify-center pointer-events-none select-none z-0 px-4 md:px-12"
        animate={{ x: x * -20, y: y * -20 }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      >
        <h1 className="text-center text-5xl sm:text-7xl md:text-8xl lg:text-[9vw] leading-none font-black tracking-tighter uppercase text-orange-500/80 w-full max-w-full">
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
      <div className="absolute bottom-10 left-6 md:bottom-16 md:left-16 z-40 max-w-md pointer-events-auto">
        <h2 className="text-lg md:text-xl font-light tracking-wide text-gray-800 mb-6 leading-relaxed">
          Your digital marketing partner for building brands creating connections and driving growth
        </h2>
        <button className="bg-orange-500 text-white px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-xs md:text-sm hover:bg-orange-600 transition-colors shadow-lg flex items-center gap-2">
          LET'S GROW TOGETHER ↗
        </button>
      </div>

      {/* 6. RIGHT SIDE TEXT */}
      <motion.div 
        className="absolute top-[45%] right-[5%] md:right-[10%] text-right z-20 pointer-events-none max-w-xs hidden md:block"
        animate={{ opacity: activeZone === 'CENTER' ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-gray-900 font-light tracking-wide text-base md:text-lg leading-relaxed">
          A digital marketing agency built for brands that dare to stand out
        </p>
      </motion.div>

      {/* 7. SCROLL DOWN INDICATOR */}
      <div className="absolute bottom-10 right-6 md:bottom-16 md:right-10 z-40 rotate-90 origin-right flex items-center gap-4 text-[10px] md:text-xs font-bold tracking-widest text-orange-600">
        SCROLL DOWN 
        <span className="text-lg">→</span>
      </div>

    </section>
  );
};

export default HeroGaze;