import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, CheckCircle, ChevronDown } from "lucide-react";

// Local assets
import userClickImg from "../assets/user-click.png";
import Clock from "./Clock";

export default function InteractiveScrollSection({ 
  triggerRef, 
  onComplete, 
  theme = "light" // "dark" | "light"
}) {
  const [step, setStep] = useState(0);
  const accumulatedDelta = useRef(0);
  const isAnimating = useRef(false);

  // Theme Helpers
  const isDark = theme === "dark";

  // Dynamic Class Definitions
  const bgStyle = isDark ? "bg-[#040814] text-white" : "bg-[#f8fafc] text-slate-900";
  const dotMeshStyle = isDark ? "bg-[radial-gradient(#1e293b_1px,transparent_1px)] opacity-40" : "bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] opacity-60";
  
  // Glowing ambient light blobs
  const glowLight1 = isDark ? "bg-[#ffc700]/10" : "bg-[#ff6500]/15";
  const glowLight2 = isDark ? "bg-[#38bdf8]/10" : "bg-[#6366f1]/15";

  // Pill Badges & Top Header Styles
  const badgeStyle = isDark
    ? "bg-[#101728]/90 border-[#1e2d4a] text-[#ffc700]"
    : "bg-white/90 border-slate-200 text-[#ff6500] shadow-sm";

  // Floating Card Glassmorphic Styles
  const cardStyle = isDark
    ? "bg-[#101728]/95 text-white border-[#1e2d4a] hover:border-[#38bdf8] shadow-2xl"
    : "bg-white/95 text-slate-900 border-slate-200/90 hover:border-[#ff6500] shadow-xl";

  // SVG Line stroke color
  const svgLineStroke = isDark ? "#38bdf8" : "#6366f1";

  // Step Indicators
  const activeDot = isDark ? "bg-[#ffc700]" : "bg-[#ff6500]";
  const inactiveDot = isDark ? "bg-[#1e2d4a]" : "bg-slate-300";

  // Local fallback ref if triggerRef isn't passed from parent
  const localRef = useRef(null);
  const activeRef = triggerRef || localRef;

  // Handle step updates smoothly with an increased debounce lock
  const changeStep = (direction) => {
    if (isAnimating.current) return;

    if (direction === "down") {
      if (step < 2) {
        isAnimating.current = true;
        setStep((prev) => prev + 1);
        setTimeout(() => {
          isAnimating.current = false;
        }, 500); // 500ms cooldown for smooth fluid transition
      } else if (onComplete) {
        onComplete();
      }
    } else if (direction === "up") {
      if (step > 0) {
        isAnimating.current = true;
        setStep((prev) => prev - 1);
        setTimeout(() => {
          isAnimating.current = false;
        }, 500);
      }
    }
  };

  // Improved wheel event handler with delta accumulation for trackpads & mice
  useEffect(() => {
    const handleWheel = (e) => {
      const direction = e.deltaY > 0 ? "down" : "up";

      // Allow natural page scroll if user is at the boundary and trying to scroll past
      if (step === 2 && direction === "down") return;
      if (step === 0 && direction === "up") return;

      e.preventDefault();

      // Accumulate delta to handle both smooth trackpads and chunky mouse wheels consistently
      accumulatedDelta.current += e.deltaY;

      // Threshold to trigger step change
      if (Math.abs(accumulatedDelta.current) > 35) {
        changeStep(accumulatedDelta.current > 0 ? "down" : "up");
        accumulatedDelta.current = 0; // Reset after trigger
      }
    };

    const element = activeRef.current;
    if (element) {
      element.addEventListener("wheel", handleWheel, { passive: false });
    }

    return () => {
      if (element) {
        element.removeEventListener("wheel", handleWheel);
      }
    };
  }, [step, activeRef]);

  return (
    <section
      ref={activeRef}
      className={`relative h-screen w-full font-sans overflow-hidden flex flex-col justify-between transition-colors duration-500 selection:bg-[#ffc700] selection:text-[#040814] ${bgStyle}`}
    >
      {/* Dot Mesh Pattern & Lighting Glows Matching Theme */}
      <div className={`pointer-events-none absolute inset-0 [background-size:24px_24px] ${dotMeshStyle}`} />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className={`absolute top-1/4 left-1/4 h-[500px] w-[500px] rounded-full blur-[160px] ${glowLight1}`} />
        <div className={`absolute bottom-1/4 right-1/4 h-[600px] w-[600px] rounded-full blur-[180px] ${glowLight2}`} />
      </div>

      {/* TOP HEADER / PROGRESS TRACKER */}
      <div className="relative z-30 pt-6 px-8 flex items-center justify-between max-w-7xl mx-auto w-full">
        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-bold uppercase tracking-wider backdrop-blur-md ${badgeStyle}`}>
          <Sparkles className="w-3.5 h-3.5" />
          Digital Growth Partner
        </div>

        {/* Step Indicator Dots */}
        <div className="flex items-center gap-2">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className={`h-2.5 rounded-full transition-all duration-500 cursor-pointer ${
                step === idx ? `w-8 ${activeDot}` : `w-2.5 ${inactiveDot}`
              }`}
              onClick={() => {
                if (!isAnimating.current) {
                  isAnimating.current = true;
                  setStep(idx);
                  setTimeout(() => { isAnimating.current = false; }, 500);
                }
              }}
            />
          ))}
        </div>
      </div>

      {/* MAIN VIEWPORT CONTENT GRID */}
      <div className="relative z-20 grid h-full w-full max-w-7xl mx-auto grid-cols-1 md:grid-cols-12 items-center gap-8 px-6 lg:px-12">
        
        {/* ============================================================
         * LEFT COLUMN: Anchored 3D Character + Node Service Cards
         * ============================================================ */}
        <div className="relative md:col-span-6 flex items-center justify-center h-full">
          
          {/* SVG Connection Lines */}
          <motion.svg
            initial={{ opacity: 0 }}
            animate={{ opacity: step >= 1 ? 0.7 : 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
          >
            <line x1="50%" y1="50%" x2="32%" y2="22%" stroke={svgLineStroke} strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="50%" y1="50%" x2="18%" y2="48%" stroke={svgLineStroke} strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="50%" y1="50%" x2="28%" y2="80%" stroke={svgLineStroke} strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="50%" y1="50%" x2="72%" y2="82%" stroke={svgLineStroke} strokeWidth="1.5" strokeDasharray="4 4" />
          </motion.svg>

          {/* Anchored 3D Character */}
          <div className="relative z-20 flex items-center justify-center">
            <div className="relative">
              <div className={`absolute inset-0 m-auto h-72 w-72 rounded-full blur-3xl ${isDark ? 'bg-[#ffc700]/20' : 'bg-[#ff6500]/20'}`} />

              <motion.img
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                src={userClickImg}
                alt="3D Character"
                className="h-[320px] w-[320px] sm:h-[380px] sm:w-[380px] object-contain relative z-20 filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.25)]"
              />
            </div>
          </div>

          {/* FLOATING CARDS (Glassmorphic Theme Pills) */}
          
          {/* Card 1: Web Development */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, x: 0, y: 0 }}
            animate={{
              opacity: step >= 1 ? 1 : 0,
              scale: step >= 1 ? 1 : 0.5,
              x: step >= 1 ? -120 : 0,
              y: step >= 1 ? -130 : 0,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className={`absolute z-35 px-5 py-2.5 rounded-full font-extrabold text-sm border flex items-center gap-2 whitespace-nowrap backdrop-blur-md ${cardStyle}`}
          >
            <span className={`w-2.5 h-2.5 rounded-full animate-ping ${isDark ? "bg-[#ffc700]" : "bg-[#ff6500]"}`} />
            Web Development
          </motion.div>

          {/* Card 2: App Development */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, x: 0, y: 0 }}
            animate={{
              opacity: step >= 1 ? 1 : 0,
              scale: step >= 1 ? 1 : 0.5,
              x: step >= 1 ? -160 : 0,
              y: step >= 1 ? -10 : 0,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 24, delay: 0.05 }}
            className={`absolute z-35 px-5 py-2.5 rounded-full font-extrabold text-sm border flex items-center gap-2 whitespace-nowrap backdrop-blur-md ${cardStyle}`}
          >
            <Sparkles className={`w-4 h-4 ${isDark ? "text-[#ffc700]" : "text-[#ff6500]"}`} />
            App Development
          </motion.div>

          {/* Card 3: SEO Optimization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, x: 0, y: 0 }}
            animate={{
              opacity: step >= 1 ? 1 : 0,
              scale: step >= 1 ? 1 : 0.5,
              x: step >= 1 ? -110 : 0,
              y: step >= 1 ? 130 : 0,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 24, delay: 0.1 }}
            className={`absolute z-35 px-5 py-2.5 rounded-full font-extrabold text-sm border flex items-center gap-2 whitespace-nowrap backdrop-blur-md ${cardStyle}`}
          >
            <CheckCircle className={`w-4 h-4 ${isDark ? "text-[#38bdf8]" : "text-[#6366f1]"}`} />
            SEO Optimization
          </motion.div>

          {/* Card 4: Social Media Marketing */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, x: 0, y: 0 }}
            animate={{
              opacity: step >= 1 ? 1 : 0,
              scale: step >= 1 ? 1 : 0.5,
              x: step >= 1 ? 80 : 0,
              y: step >= 1 ? 140 : 0,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 24, delay: 0.15 }}
            className={`absolute z-35 px-5 py-2.5 rounded-full font-extrabold text-sm border flex items-center gap-2 whitespace-nowrap backdrop-blur-md ${cardStyle}`}
          >
            Social Media Marketing
          </motion.div>

        </div>

        {/* ============================================================
         * RIGHT COLUMN: Featured Video / Clock Appears (Step 2)
         * ============================================================ */}
        <div className="md:col-span-6 flex flex-col justify-center items-center h-full">
          <AnimatePresence mode="wait">
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 50, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 50, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="w-full flex justify-center"
              >
                <Clock theme={theme} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* BOTTOM SCROLL INDICATOR */}
      <div className="relative z-30 pb-6 flex flex-col items-center justify-center text-center">
        <span className={`text-xs font-semibold mb-1 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
          {step < 2 ? "Scroll to reveal strategy" : "Scroll down to next section"}
        </span>
        <ChevronDown className={`w-5 h-5 animate-bounce ${isDark ? "text-[#ffc700]" : "text-[#ff6500]"}`} />
      </div>

    </section>
  );
}