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
  const activeZoneData =
    activeZone !== 'CENTER' ? HERO_CONFIG.zones[activeZone] : null;

  return (
    <section
      className="
        hero-gaze dgp-responsive-hero relative w-full overflow-hidden
        bg-gradient-to-r from-[#f98e4a] via-[#fce5d4] to-[#f98e4a]
        h-[100svh] min-h-[560px]
        max-md:h-[100svh] max-md:min-h-[600px]
      "
    >
      {/* 1. TOP BAR (reserved — hidden on mobile so it doesn't crowd) */}
      <nav className="absolute top-0 left-0 w-full flex justify-end items-center px-6 md:px-10 py-6 z-50" />

      {/* 2. BACKGROUND TITLE */}
      {/* Original title wrapper before mobile subtitle & stack layout:
      <motion.div
        className="
          absolute left-0 z-0 flex w-full justify-center
          px-3 pointer-events-none select-none
          top-[12%] sm:top-[12%] md:top-[13%]
          sm:px-4 md:px-12
        "
        animate={{ x: x * -20, y: y * -20 }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      >
        <h1
          className="
            hero-gaze-title w-full max-w-full text-center font-black uppercase
            leading-[0.9] tracking-tighter text-orange-500/80
            text-[clamp(2rem,11vw,5rem)]
            sm:text-6xl md:text-8xl lg:text-[9vw]
          "
        >
          BEYOND MARKETING
        </h1>
      </motion.div>
      */}
      <motion.div
        className="
          hero-gaze-header absolute left-0 z-20 md:z-0 flex w-full flex-col items-center
          px-4 pointer-events-none select-none
          top-[14%] sm:top-[13%] md:top-[13%]
          sm:px-4 md:px-12
        "
        animate={{ x: x * -20, y: y * -20 }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      >
        <h1
          className="
            hero-gaze-title w-full max-w-full text-center font-black uppercase
            leading-[0.9] tracking-tighter text-orange-500/80
            text-[clamp(2rem,11vw,5rem)]
            sm:text-6xl md:text-8xl lg:text-[9vw]
          "
        >
          BEYOND MARKETING
        </h1>
        {/* Mobile-only tagline stacked cleanly under the headline */}
        <p className="hero-gaze-mobile-tagline mt-3 max-w-[18.5rem] text-center text-[13px] font-medium leading-snug tracking-wide text-gray-900/85 md:hidden">
          A digital marketing agency built for brands that dare to stand out
        </p>
      </motion.div>

      {/* 3. HUMAN MODEL */}
      <div className="absolute inset-0 flex items-end justify-center pb-0 z-10">
        <HumanModel activeZone={activeZone} />
      </div>

      {/* Mobile-only soft cream fade behind bottom copy/CTA for clear contrast */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[38svh] bg-gradient-to-t from-[#fff3ea]/95 via-[#fff3ea]/75 via-[48%] to-transparent md:hidden" />

      {/* 4. FLOATING CARDS */}
      <div className="absolute inset-0 z-30 pointer-events-none">
        <GazeCard zoneData={activeZoneData} />
      </div>

      {/* 5. BOTTOM LEFT COPY + CTA */}
      {/* Original bottom copy + CTA before mobile right clearance:
      <div
        className="
          hero-gaze-copy absolute z-40 pointer-events-auto
          left-4 right-4 bottom-6
          max-w-[min(26rem,calc(100%-2rem))]
          md:left-16 md:right-auto md:bottom-16
          max-md:bottom-6 max-md:left-4 max-md:right-4
        "
      >
        <h2
          className="
            mb-3 text-sm font-light leading-relaxed tracking-wide text-gray-800
            sm:text-base md:mb-6 md:text-xl
            max-md:leading-snug
          "
        >
          Your digital marketing partner for building brands creating connections
          and driving growth
        </h2>
        <a
          href="/contact-us"
          className="
            inline-flex items-center gap-2 rounded-full bg-orange-500
            px-4 py-2.5 text-[11px] font-bold text-white shadow-lg
            transition-colors hover:bg-orange-600
            sm:px-6 sm:py-3 sm:text-xs
            md:px-8 md:py-4 md:text-sm
          "
        >
          LET'S GROW TOGETHER ↗
        </a>
      </div>
      */}
      <div
        className="
          hero-gaze-copy absolute z-40 pointer-events-auto
          left-4 right-[4.25rem] bottom-5
          max-w-[min(26rem,calc(100%-2rem))]
          md:left-16 md:right-auto md:bottom-16
        "
      >
        <h2
          className="
            mb-3 text-sm font-light leading-relaxed tracking-wide text-gray-800
            sm:text-base md:mb-6 md:text-xl
            max-md:font-medium max-md:leading-snug max-md:text-gray-900
          "
        >
          Your digital marketing partner for building brands creating connections
          and driving growth
        </h2>
        <a
          href="/contact-us"
          className="
            inline-flex items-center gap-2 rounded-full bg-orange-500
            px-4 py-2.5 text-[11px] font-bold text-white shadow-lg
            transition-colors hover:bg-orange-600
            sm:px-6 sm:py-3 sm:text-xs
            md:px-8 md:py-4 md:text-sm
          "
        >
          LET'S GROW TOGETHER ↗
        </a>
      </div>

      {/* 6. RIGHT SIDE TEXT (desktop only) */}
      <motion.div
        className="
          hero-gaze-side-copy absolute z-20 hidden max-w-xs text-right pointer-events-none
          right-[5%] top-[45%]
          md:right-[10%] md:block
        "
        animate={{ opacity: activeZone === 'CENTER' ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-gray-900 font-light tracking-wide text-base md:text-lg leading-relaxed">
          A digital marketing agency built for brands that dare to stand out
        </p>
      </motion.div>

      {/* 7. SCROLL DOWN INDICATOR (desktop only to avoid collision on mobile) */}
      <div
        className="
          hero-gaze-scroll absolute z-40 hidden
          md:flex md:items-center md:gap-4 md:text-xs
          md:origin-right md:rotate-90 md:bottom-16 md:right-10
          font-bold tracking-widest text-orange-600
        "
      >
        SCROLL DOWN
        <span className="text-lg">→</span>
      </div>
    </section>
  );
};

export default HeroGaze;
