import {
  Code2, Megaphone, MousePointerClick, Search, Share2, 
  Globe, Smartphone, Palette, Database, Cloud, Lock, 
  Cpu, Terminal, Layers, Layout, Server, Zap, Shield, FileText, Settings
} from "lucide-react";
import { motion } from "framer-motion";
import {useEffect, useRef, useState, useCallback} from "react";
import ManVideo from "../assets/standing-man.mp4";

const services = [
  { name: "Social Media Marketing", icon: Share2 },
  { name: "SEO Optimization", icon: Search },
  { name: "Web & App Development", icon: Code2 },
  { name: "Digital Marketing", icon: Megaphone },
  { name: "Google ADS", icon: MousePointerClick },
  { name: "UI/UX Design", icon: Layout },
  { name: "Cloud Integration", icon: Cloud },
  { name: "Cyber Security", icon: Shield },
  { name: "Database Management", icon: Database },
  { name: "API Development", icon: Terminal },
  { name: "Brand Strategy", icon: Palette },
  { name: "Mobile Solutions", icon: Smartphone },
  { name: "Global Expansion", icon: Globe },
  { name: "Performance Boost", icon: Zap },
  { name: "System Architecture", icon: Server },
  { name: "DevOps Pipeline", icon: Cpu },
  { name: "Data Encryption", icon: Lock },
  { name: "Content Strategy", icon: FileText },
  { name: "Custom Tech Stack", icon: Layers },
  { name: "Maintenance & Support", icon: Settings },
];

const personLabels = [
  { text: "SEO", className: "right-[55%] top-[20%] z-30" },
  { text: "Web & App Development", className: "right-[5%] top-[23%] z-30" },
  { text: "Digital Marketing", className: "right-[8%] top-[38%] z-30" },
  { text: "Social Media Marketing", className: "right-[10%] top-[53%] z-30" },
  { text: "Google ADS", className: "left-[28%] top-[48%] z-30" },
];

function BackgroundPattern({ isDark }) {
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
              <circle
                cx="28"
                cy="28"
                r="1.75"
                className={isDark ? "fill-amber-500/40" : "fill-orange-600/30"}
              />
              <path
                d="M 28 28 L 84 28 M 28 28 L 28 84"
                fill="none"
                stroke={isDark ? "rgba(245, 130, 32, 0.12)" : "rgba(234, 88, 12, 0.08)"}
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#bhagwa-dot-grid)" />
        </svg>
      </motion.div>

      <motion.div
        className={`absolute -top-12 left-1/4 w-80 h-80 rounded-full blur-[110px] pointer-events-none ${
          isDark ? "bg-amber-500/15" : "bg-orange-600/10"
        }`}
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.35, 0.6, 0.35],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}

const DigitalOrbitSection = () => {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [progress, setProgress] = useState(0);
  
  const isDragging = useRef(false);
  const startY = useRef(0);

  // Always active continuous smooth auto-glide
  useEffect(() => {
    let rafId;
    let lastTime = performance.now();

    const animate = (time) => {
      const dt = (time - lastTime) / 1000;
      lastTime = time;
      
      if (!isDragging.current) {
        setProgress((prev) => (prev - dt * 0.35 + services.length) % services.length);
      }
      
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Inverted wheel direction to match natural scroll flow
  const handleWheel = useCallback((e) => {
    e.preventDefault();
    const delta = -e.deltaY * 0.005;
    setProgress((prev) => (prev + delta + services.length) % services.length);
  }, []);

  // Mouse/Touch Drag Handlers with corrected direction
  const handleMouseDown = (e) => {
    isDragging.current = true;
    startY.current = e.clientY;
  };

  const handleMouseMove = useCallback((e) => {
    if (!isDragging.current) return;
    const deltaY = e.clientY - startY.current;
    startY.current = e.clientY;
    // Inverted deltaY so dragging down moves items downward naturally
    const delta = -deltaY * 0.01;
    setProgress((prev) => (prev + delta + services.length) % services.length);
  }, []);

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    section.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      section.removeEventListener("wheel", handleWheel);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [handleMouseMove, handleWheel]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.playsInline = true;
    video.loop = true;
    video.preload = "auto";
    video.play().catch(() => {});
  }, []);

  const radius = 250;
  const visibleCount = 7;
  const totalArc = 110;
  const angleStep = totalArc / (visibleCount - 1);

  const baseIndex = Math.floor(progress);
  const frac = progress - baseIndex;

  return (
    <section 
      ref={sectionRef} 
      onMouseDown={handleMouseDown}
      className="w-full overflow-hidden bg-white py-2 sm:py-4 lg:py-8 cursor-grab active:cursor-grabbing"
    >
      <BackgroundPattern isDark={false} />
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="relative min-h-[560px] lg:min-h-[600px]">
          <div className="absolute inset-0 flex items-center justify-between">
            
            {/* Left Side: Semi-Circle Orbit Track */}
            <div className="relative h-[460px] w-1/2 lg:h-[520px]">
              <div className="absolute left-[-320px] top-1/2 h-[620px] w-[620px] -translate-y-1/2 overflow-visible sm:left-[-340px] z-30">
                
                {/* Dashed Circular Track */}
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-neutral-300 pointer-events-none" style={{ width: "500px", height: "500px" }} />

                {Array.from({ length: visibleCount + 2 }).map((_, slotIndex) => {
                  const relativeSlot = slotIndex - 1;
                  const effectivePosition = relativeSlot - frac;
                  
                  const serviceIndex = (baseIndex + relativeSlot + services.length) % services.length;
                  const service = services[serviceIndex];

                  const angle = -55 + effectivePosition * angleStep;
                  const radian = (angle * Math.PI) / 180;
                  
                  const x = 250 + radius * Math.cos(radian) - 19;
                  const y = 250 + radius * Math.sin(radian) - 19;

                  let opacity = 1;
                  if (effectivePosition < 0) {
                    opacity = 1 + effectivePosition;
                  } else if (effectivePosition > visibleCount - 1) {
                    opacity = visibleCount - effectivePosition;
                  }
                  opacity = Math.max(0, Math.min(1, opacity));

                  const IconComponent = service.icon;
                  const isCenter = relativeSlot === Math.floor(visibleCount / 2);

                  return (
                    <div
                      key={serviceIndex}
                      onClick={() => setProgress((baseIndex + relativeSlot + services.length) % services.length)}
                      className="absolute z-40 flex items-center gap-3 cursor-pointer transition-transform duration-75 select-none"
                      style={{
                        left: `${x}px`,
                        top: `${y}px`,
                        opacity: opacity,
                        pointerEvents: opacity > 0.2 ? "auto" : "none",
                      }}
                    >
                      {/* Icon Badge with Glass Effect & Dark Border */}
                      <div className={`flex h-[38px] w-[38px] items-center justify-center rounded-full border bg-white/70 backdrop-blur-md shadow-md transition-colors duration-300 shrink-0 ${
                        isCenter ? "border-orange-500 shadow-orange-500/20 bg-orange-50/80" : "border-neutral-900/20"
                      }`}>
                        <IconComponent className={`h-[16px] w-[16px] transition-colors duration-300 ${isCenter ? "text-orange-500" : "text-neutral-800"}`} strokeWidth={2.2} />
                      </div>

                      {/* Service Text Badge with Glass Effect & Dark Border */}
                      <div className={`whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-semibold shadow-md backdrop-blur-md transition-all duration-300 ${
                        isCenter 
                          ? "border-orange-500 text-orange-600 bg-orange-50/80 shadow-orange-500/10" 
                          : "border-neutral-900/20 bg-white/70 text-neutral-800"
                      }`}>
                        {service.name}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Side: Grouped Character Video & Floating Badges */}
            <div className="relative flex w-1/2 items-center justify-center pr-4 sm:pr-8 lg:pr-12">
              <div className="relative flex items-center justify-center w-full h-full">
                
                {/* Character Video (z-20) */}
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
                  className="relative z-20 h-auto w-[230px] object-contain sm:w-[275px] lg:w-[330px]"
                  aria-label="Digital marketing specialist"
                />

                {/* Floating Badges */}
                {personLabels.map(({ text, className }) => (
                  <div key={text} className={`absolute ${className} hidden sm:block`}>
                    <div className="whitespace-nowrap rounded-md border border-neutral-900/20 bg-white/70 backdrop-blur-md px-3.5 py-2 text-[10px] font-semibold text-neutral-800 shadow-md lg:text-[11px]">
                      {text}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default DigitalOrbitSection;