import React, { useRef } from 'react';
import { useInView } from 'framer-motion';

import Healthy_Img from '../assets/brands/heathy.png';
import Desi_Food_Img from '../assets/brands/desi food logo.svg';
import Sanatanlok_Img from '../assets/brands/sanantan logo.svg';
import Elite_Img from '../assets/brands/elite logo.svg';
import Holiday_Img from '../assets/brands/holiday logo.svg';
import Abrasivestocks_Img from '../assets/brands/abrasivestocks-logo.jpg';
import Speedy_Img from '../assets/brands/logo-speedy-line-marking.webp';
import Master_Img from '../assets/brands/master-demo-logo.png';
import Master_Epoxy_Img from '../assets/brands/Masterlogoo2-main-1.png';

// Sample logo data based on your design
const LOGOS = [
  {
    name: 'Healthy Bharat Mission Foundation',
    icon: Healthy_Img,
  },
  {
    name: 'Sanatanlok Kalyan Foundation',
    icon: Sanatanlok_Img,
  },
  {
    name: 'Abrasivestocks',
    icon: Abrasivestocks_Img,
  },
  {
    name: 'Speedy',
    icon: Speedy_Img,
  },
  {
    name: 'Master Demolition',
    icon: Master_Img,
  },
  {
    name: 'Master Epoxy',
    icon: Master_Epoxy_Img,
  }
];

export default function WorkWithSection({ isDark = false }) {
  const sectionRef = useRef(null);
  const isVisible = useInView(sectionRef, { once: false, margin: '100px' });
  // Triplicated arrays to ensure smooth, uninterrupted infinite scrolling
  const row1Logos = [...LOGOS, ...LOGOS, ...LOGOS];
  const row2Logos = [...LOGOS, ...LOGOS, ...LOGOS];

  return (
    <section ref={sectionRef} className={`relative w-full py-2 px-4 overflow-hidden select-none transition-colors duration-500 ${isDark ? 'bg-[#070503] text-white' : 'bg-white text-black'}`}>
      
      {/* Subtle Diagonal Stripes (Orange for dark mode, subtle neutral/gray for light mode) */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            ${isDark ? '#ff5500' : '#000000'},
            ${isDark ? '#ff5500' : '#000000'} 40px,
            transparent 40px,
            transparent 80px
          )`
        }}
      />

      {/* Header Title Area */}
      <div className="relative z-10 text-center max-w-4xl mx-auto mb-14">
        <h2 className="text-6xl md:text-8xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#FF5100] via-[#FF6A13] to-[#FF8C38]">
          WORK WITH
        </h2>
        <p className={`font-medium mt-3 text-sm md:text-base tracking-wider ${isDark ? 'text-zinc-400' : 'text-neutral-600'}`}>
          Let&apos;s build something impactful together.
        </p>
      </div>

      {/* Marquee Containers with Alpha Edge Masks */}
      <div className="relative z-10 flex flex-col gap-10 max-w-7xl mx-auto">
        
        {/* ROW 1: Infinite Scroll LEFT */}
        <div className={`relative w-full overflow-hidden flex ${isDark ? '[mask-image:linear-gradient(to_right,transparent,#070503_12%,#070503_88%,transparent)]' : '[mask-image:linear-gradient(to_right,transparent,white_12%,white_88%,transparent)]'}`}>
          <div className="flex gap-8 w-max animate-scroll-left hover:[animation-play-state:paused]" style={{ animationPlayState: isVisible ? 'running' : 'paused' }}>
            {row1Logos.map((item, index) => (
              <LogoCard key={`r1-${index}`} name={item.name} icon={item.icon} isDark={isDark} />
            ))}
          </div>
        </div>

        {/* ROW 2: Infinite Scroll RIGHT */}
        <div className={`relative w-full overflow-hidden hidden sm:flex flex ${isDark ? '[mask-image:linear-gradient(to_right,transparent,#070503_12%,#070503_88%,transparent)]' : '[mask-image:linear-gradient(to_right,transparent,white_12%,white_88%,transparent)]'}`}>
          <div className="flex gap-8 w-max animate-scroll-right hover:[animation-play-state:paused]" style={{ animationPlayState: isVisible ? 'running' : 'paused' }}>
            {row2Logos.map((item, index) => (
              <LogoCard key={`r2-${index}`} name={item.name} icon={item.icon} isDark={isDark} />
            ))}
          </div>
        </div>

      </div>

      {/* Keyframe Animations */}
      <style>{`
        @keyframes scrollLeft {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }

        @keyframes scrollRight {
          0% {
            transform: translateX(-33.333%);
          }
          100% {
            transform: translateX(0);
          }
        }

        .animate-scroll-left {
          animation: scrollLeft 25s linear infinite;
        }

        .animate-scroll-right {
          animation: scrollRight 25s linear infinite;
        }
      `}</style>
    </section>
  );
}

// Single Card Component adapting to isDark prop
function LogoCard({ name, icon, isDark }) {
  return (
    <div className="flex flex-col items-center justify-center w-40 md:w-48 group cursor-pointer">
      {/* Circle container adapting styles based on theme */}
      <div className={`w-24 h-24 md:w-28 md:h-28 rounded-full border flex items-center justify-center p-4 transition-all duration-300 group-hover:scale-105 group-hover:border-[#FF5100]/60 ${
        isDark 
          ? 'border-zinc-800/80 bg-[#120e0a] shadow-lg group-hover:shadow-[0_0_25px_rgba(255,81,0,0.35)]' 
          : 'border-neutral-200 bg-white shadow-md group-hover:shadow-[0_0_20px_rgba(255,81,0,0.15)]'
      }`}>
        <img 
          src={icon} 
          alt={name} 
          className="max-w-full max-h-full object-contain opacity-80 group-hover:opacity-100 transition-all duration-300" 
        />
      </div>
      
      {/* Text style switching */}
      <span className={`text-xs font-medium text-center mt-3 line-clamp-2 px-2 group-hover:text-[#FF5100] transition-colors ${
        isDark ? 'text-zinc-400' : 'text-neutral-700'
      }`}>
        {name}
      </span>
    </div>
  );
}
