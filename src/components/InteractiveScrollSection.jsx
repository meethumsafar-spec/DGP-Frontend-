import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import userClickImg from "../assets/user-click.png";

export default function InteractiveScrollSection() {
  const containerRef = useRef(null);

  /*
   * Track scroll progress through this pinned container
   */
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  /*
   * 1. 3D Character Motion & Permanent Disappearance
   * - 0.00 to 0.35: Full visibility at enlarged size (max ~420px)
   * - 0.35 to 0.52: Scales up & slides up slightly while fading out to 0
   */
  const characterScale = useTransform(scrollYProgress, [0, 0.35, 0.52], [1, 1.15, 0.7]);
  const characterY = useTransform(scrollYProgress, [0, 0.35, 0.52], ["0vh", "-5vh", "-25vh"]);
  const characterOpacity = useTransform(scrollYProgress, [0.35, 0.5], [1, 0]);

  /*
   * 2. Left Image Gallery Reveal
   * - 0.50 to 0.70: Fades in and slides up ONLY AFTER character disappears
   */
  const galleryOpacity = useTransform(scrollYProgress, [0.5, 0.7], [0, 1]);
  const galleryY = useTransform(scrollYProgress, [0.5, 0.7], [60, 0]);

  /*
   * 3. Right Text Content Reveal
   * - 0.58 to 0.78: Fades in directly after gallery
   */
  const textOpacity = useTransform(scrollYProgress, [0.58, 0.78], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.58, 0.78], [40, 0]);

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-[#090807] text-white">
      {/* Background Lighting Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[550px] w-[550px] rounded-full bg-orange-500/10 blur-[160px]" />
      </div>

      {/* Sticky Viewport Frame */}
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-6 lg:px-16">
        
        {/* Main Content Grid Container (Reveals after character exits) */}
        <div className="relative grid h-full w-full max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-12 z-20">
          
          {/* LEFT SIDE: Image Gallery Grid */}
          <motion.div
            style={{
              opacity: galleryOpacity,
              y: galleryY,
            }}
            className="grid grid-cols-12 gap-4 md:col-span-7"
          >
            {/* Primary Image */}
            <div className="group relative col-span-7 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/50 shadow-2xl backdrop-blur-md">
              <img
                src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80"
                alt="Digital Strategy"
                className="h-[300px] sm:h-[400px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
            </div>

            {/* Stacked Secondary Images */}
            <div className="col-span-5 flex flex-col justify-between gap-4">
              <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/50 shadow-lg backdrop-blur-md">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=500&q=80"
                  alt="Analytics Dashboard"
                  className="h-[142px] sm:h-[192px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/50 shadow-lg backdrop-blur-md">
                <img
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=500&q=80"
                  alt="Team Collaboration"
                  className="h-[142px] sm:h-[192px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Text Content */}
          <div className="flex flex-col justify-center md:col-span-5">
            <motion.div
              style={{
                opacity: textOpacity,
                y: textY,
              }}
              className="space-y-6"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-orange-400 uppercase backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
                Digital Growth Partner
              </div>

              {/* Title */}
              <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.15]">
                Transforming Ideas Into <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500">
                  Digital Dominance
                </span>
              </h2>

              {/* Description */}
              <p className="text-sm text-zinc-300 leading-relaxed sm:text-base font-normal">
                We craft tailored marketing strategies that generate qualified leads, boost conversions, and elevate your brand's presence across every digital channel.
              </p>

              {/* Stats Mini Grid */}
              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-zinc-800/80">
                <div>
                  <h4 className="text-2xl font-bold text-white">98%</h4>
                  <p className="text-xs text-zinc-400">Client Satisfaction</p>
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-orange-400">3.5x</h4>
                  <p className="text-xs text-zinc-400">Average ROI Boost</p>
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-2">
                <button className="group relative inline-flex items-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-orange-500/20 transition-all duration-300 hover:shadow-orange-500/40 hover:scale-[1.02] active:scale-95">
                  <span>Get Started Now</span>
                  <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </motion.div>
          </div>

        </div>

        {/* ENLARGED INITIAL 3D CHARACTER (Disappears and stays hidden as gallery/text appear) */}
        <motion.div
          style={{
            scale: characterScale,
            y: characterY,
            opacity: characterOpacity,
          }}
          className="pointer-events-none absolute z-30 flex items-center justify-center inset-0 m-auto"
        >
          <div className="relative flex flex-col items-center justify-center">
            {/* Ambient Backlight Halo */}
            <div className="absolute h-96 w-96 rounded-full bg-orange-500/30 blur-3xl" />
            
            {/* Character Image (Increased size to max 420px) */}
            <motion.img
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              src={userClickImg}
              alt="3D Character"
              className="h-[380px] w-[380px] sm:h-[420px] sm:w-[420px] max-w-full object-contain relative z-10 filter drop-shadow-[0_30px_45px_rgba(0,0,0,0.7)]"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}