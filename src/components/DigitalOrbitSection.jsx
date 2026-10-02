import {
  Code2, Megaphone, MousePointerClick, Search, Share2, 
  Globe, Smartphone, Palette, Database, Cloud, Lock, 
  Cpu, Terminal, Layers, Layout, Server, Zap, Shield, FileText, Settings,
  Trophy, Target, Users, TrendingUp, ArrowRight
} from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import ManVideo from "../assets/standing-man.mp4";

const personLabels = [
  { text: "SEO", className: "right-[58%] top-[18%]", lineClass: "w-16 rotate-[-15deg] right-[48%] top-[24%]" },
  { text: "Web & App Development", className: "right-[2%] top-[22%]", lineClass: "w-20 rotate-[10deg] right-[24%] top-[28%]" },
  { text: "Digital Marketing", className: "right-[5%] top-[40%]", lineClass: "w-14 rotate-[5deg] right-[20%] top-[43%]" },
  { text: "Social Media Marketing", className: "left-[15%] top-[54%]", lineClass: "w-20 rotate-[-10deg] left-[32%] top-[51%]" },
  { text: "Google ADS", className: "left-[20%] top-[34%]", lineClass: "w-14 rotate-[-20deg] left-[32%] top-[38%]" },
];

function BackgroundPattern() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <motion.div
        className="absolute inset-0 flex flex-wrap items-center justify-around opacity-40"
        animate={{
          x: ["0%", "1.5%", "-1.5%", "0%"],
          y: ["0%", "-1.5%", "1.5%", "0%"],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg className="w-full h-full absolute inset-0" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="bhagwa-dot-grid" width="56" height="56" patternUnits="userSpaceOnUse">
              <circle cx="28" cy="28" r="1.75" className="fill-orange-600/30" />
              <path
                d="M 28 28 L 84 28 M 28 28 L 28 84"
                fill="none"
                stroke="rgba(234, 88, 12, 0.08)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#bhagwa-dot-grid)" />
        </svg>
      </motion.div>
    </div>
  );
}

const AboutUsSection = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.playsInline = true;
    video.loop = true;
    video.play().catch(() => {});
  }, []);

  return (
    <section className="w-full overflow-hidden bg-white py-12 pb-0 lg:py-20 lg:pb-0 relative">
      <BackgroundPattern />
      
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT SIDE: Dynamic Zoom-In & Fade Up Animation */}
          <motion.div 
            className="lg:col-span-7 flex flex-col justify-center"
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Header Title */}
            <div className="flex flex-col mb-4">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight uppercase">
                <span className="text-orange-600">ABOUT</span> <span className="text-neutral-900">US</span>
              </h2>
              <span className="text-[11px] font-bold tracking-[0.25em] text-orange-600 uppercase mt-1">
                DIGITAL GROWTH PARTNER
              </span>
            </div>

            {/* Subheading */}
            <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-neutral-900 tracking-tight leading-snug mb-4">
              We turn digital presence into <br />
              business growth.
            </h3>

            {/* Description */}
            <p className="text-neutral-600 text-sm sm:text-base leading-relaxed mb-8 max-w-xl">
              At Digital Growth Partner, strategy, creativity and performance come together to turn visibility into leads, customers and sustainable growth.
            </p>

            {/* 4 Stat Cards Grid with Staggered Entrance */}
            <motion.div 
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8"
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.3 }}
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1,
                  }
                }
              }}
            >
              {[
                { icon: Trophy, title: "10+", sub: "Years", desc: "Digital Marketing Experience" },
                { icon: Target, title: "6+", sub: "Years", desc: "Experienced Specialists" },
                { icon: Users, title: "360°", sub: "", desc: "Digital Growth Solutions" },
                { icon: TrendingUp, title: "Results Focused", sub: "", desc: "Strategy & Execution" }
              ].map((card, idx) => (
                <motion.div 
                  key={idx}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
                  }}
                  className="rounded-2xl border border-orange-400/40 bg-white p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center"
                >
                  <div className="h-10 w-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600 mb-2">
                    <card.icon className="h-5 w-5" />
                  </div>
                  <h4 className="text-xl sm:text-2xl font-black text-neutral-900">{card.title}</h4>
                  {card.sub && <span className="text-xs font-bold text-neutral-800 mb-1">{card.sub}</span>}
                  <p className="text-[11px] text-neutral-500 leading-tight mt-1">{card.desc}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-600/25 hover:from-orange-700 hover:to-amber-600 transition-all"
              >
                let’s grow your brand
              </a>
              <a
                href="#team"
                className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 hover:text-orange-600 transition-colors group"
              >
                Meet our team
                {/* Dot with straight line indicator */}
                <span className="inline-flex items-center">
                  <span className="h-2 w-2 rounded-full bg-orange-500 inline-block group-hover:scale-125 transition-transform" />
                  <span className="h-[2px] w-[12.2rem] bg-orange-500 inline-block group-hover:w-8 transition-all" />
                </span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Smooth Spring Entrance & Badge Float Effect */}
          <motion.div 
            className="lg:col-span-5 relative flex items-center justify-center min-h-[480px]"
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.9, type: "spring", stiffness: 80, damping: 15 }}
          >
            <div className="relative flex items-center justify-center w-full">
              
              {/* Character Video */}
              <video
                ref={videoRef}
                src={ManVideo}
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
                controls={false}
                disablePictureInPicture
                disableRemotePlayback
                className="relative z-20 h-auto w-[250px] sm:w-[290px] lg:w-[330px] object-contain drop-shadow-xl"
                aria-label="Digital marketing specialist"
              />

              {/* Dotted Connecting Lines & Floating Badges with Pop-in Animation */}
              {personLabels.map(({ text, className, lineClass }, index) => (
                <motion.div 
                  key={text}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1, type: "spring" }}
                >
                  {/* Dotted connector guideline */}
                  <div className={`absolute border-t border-dashed border-orange-400/60 pointer-events-none hidden sm:block ${lineClass}`} />
                  
                  {/* Floating Badge */}
                  <div className={`absolute ${className} hidden sm:block z-30`}>
                    <div className="whitespace-nowrap rounded-md border border-neutral-900/15 bg-white/90 backdrop-blur-md px-3 py-1.5 text-[11px] font-semibold text-neutral-800 shadow-md">
                      {text}
                    </div>
                  </div>
                </motion.div>
              ))}

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;