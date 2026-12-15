import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import Header from './Navbar';
import Video_1 from '../assets/videos/video-1.mp4';

export default function HeroSection_3() {
  const tickerItems = [
    'Local SEO',
    'Web Design & Development',
    'PPC (Google Ads)',
    'Social Media Marketing',
    'Link Building',
    'App Development',
    'Paid Media',
  ];

  return (
    <div className="dgp-responsive-hero relative w-screen h-screen overflow-hidden bg-[#040814] text-white font-sans select-none flex flex-col justify-between">
      
      {/* Background Video Player (Safari-compatible with playsInline & webkit-playsinline) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          webkit-playsinline="true"
          preload="auto"
          className="w-full h-full object-cover opacity-35"
        >
          <source src={Video_1} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Dark Navy Overlay for maximum text contrast */}
        <div className="absolute inset-0 bg-[#040814]/75" />
      </div>

      {/* ================= TOP HEADER ================= */}
       <Header />

      {/* ================= HERO CONTENT (CENTER) ================= */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 my-auto pointer-events-auto">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.05] mb-6">
            <span className="text-[#ffc700]">Your Business.</span> <br />
            <span className="text-white">Our Growth </span>
            <span className="italic font-serif text-[#ffc700] font-normal">Strategy.</span>
          </h1>

          <p className="text-slate-300 text-base md:text-lg font-normal leading-relaxed mb-8 max-w-lg">
            SEO, Paid Media, Social & Web — Connected by one strategy built around your growth.
          </p>

          <div className="flex flex-col items-start space-y-3">
            <div className="flex items-center space-x-2 text-xl font-semibold text-white">
              <span>Start Growing</span>
              <ArrowUpRight className="w-5 h-5 text-[#ffc700]" />
            </div>
            <button className="bg-[#ffc700] hover:bg-[#e5b300] text-[#040814] font-bold text-sm px-8 py-3.5 rounded-xl shadow-lg shadow-[#ffc700]/20 transition-all duration-200">
              Connect with us
            </button>
          </div>
        </div>
      </div>

      {/* ================= BOTTOM MARQUEE RIBBON ================= */}
      <div className="relative z-20 w-full overflow-hidden pb-4 pointer-events-auto">
        <div className="w-[110%] -ml-[5%] transform -rotate-2 bg-[#ffc700] text-[#040814] py-3 shadow-2xl overflow-hidden">
          <div className="flex space-x-8 animate-marquee whitespace-nowrap text-sm font-black uppercase tracking-wider">
            {[...tickerItems, ...tickerItems, ...tickerItems].map((item, index) => (
              <span key={index} className="flex items-center space-x-8">
                <span>• {item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Marquee Keyframes */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </div>
  );
}
