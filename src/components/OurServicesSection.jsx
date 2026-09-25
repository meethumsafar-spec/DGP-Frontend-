import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";

const allServices = [
  {
    id: "seo",
    title: "SEO Service",
    description:
      "Improve your search visibility, attract qualified traffic, and grow your business organically with strategic SEO.",
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" />
        <path d="M11 8v6M8 11h6" />
      </svg>
    ),
  },
  {
    id: "web-dev",
    title: "Web Design & Development",
    description:
      "Create fast, modern, responsive websites designed to deliver exceptional user experiences and drive business growth.",
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
        <path d="M6 8l4 4-4 4M14 16h4" />
      </svg>
    ),
  },
  {
    id: "social-media",
    title: "Social Media Marketing",
    description:
      "Build your brand presence, engage your audience, and turn social platforms into powerful growth channels.",
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
    ),
  },
  {
    id: "ppc",
    title: "PPC & Google Ads",
    description:
      "Maximize ROI with targeted paid campaigns that deliver instant qualified leads and trackable conversions.",
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    id: "content",
    title: "Content Marketing",
    description:
      "Engaging, conversion-focused content designed to establish industry authority and fuel search rankings.",
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
];

export default function OurServicesSection() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  /*
   * 1. Scroll-Driven Image Center Split
   */
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Adjusted ranges for ultra-smooth curtain opening
  const leftSplitX = useTransform(scrollYProgress, [0.05, 0.55], ["0%", "-100%"]);
  const rightSplitX = useTransform(scrollYProgress, [0.05, 0.55], ["0%", "100%"]);
  const splitOpacity = useTransform(scrollYProgress, [0.45, 0.65], [1, 0]);

  /*
   * Next / Prev Circular Handlers
   */
  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % allServices.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + allServices.length) % allServices.length);
  };

  /*
   * 2. Clockwise Auto-Rotation Every 5 Seconds (Pauses on Hover/Touch)
   */
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, activeIndex]);

  /*
   * Position calculator for 3 visible circular cards
   */
  const getCardProps = (index) => {
    const total = allServices.length;
    let diff = (index - activeIndex) % total;
    if (diff < -Math.floor(total / 2)) diff += total;
    if (diff > Math.floor(total / 2)) diff -= total;

    if (diff === 0) {
      // CENTER ACTIVE CARD (Orange Background)
      return {
        x: "0%",
        y: "-15px",
        scale: 1.05,
        zIndex: 30,
        opacity: 1,
        isCenter: true,
      };
    } else if (diff === -1) {
      // Left Side Card
      return {
        x: "-105%",
        y: "30px",
        scale: 0.9,
        zIndex: 10,
        opacity: 0.9,
        isCenter: false,
      };
    } else if (diff === 1) {
      // Right Side Card
      return {
        x: "105%",
        y: "30px",
        scale: 0.9,
        zIndex: 10,
        opacity: 0.9,
        isCenter: false,
      };
    } else {
      // Offscreen Hidden Cards
      return {
        x: diff < 0 ? "-180%" : "180%",
        y: "80px",
        scale: 0.7,
        zIndex: 0,
        opacity: 0,
        isCenter: false,
      };
    }
  };

  return (
    <section ref={containerRef} className="relative h-[320vh] bg-[#fffaf5] text-zinc-900">
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-4 md:px-12">
        
        {/* --- REVEALED SERVICES CONTENT --- */}
        <div 
          className="relative z-10 flex h-full w-full max-w-7xl flex-col items-center justify-center py-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          
          {/* Section Header */}
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-4xl font-extrabold sm:text-5xl md:text-6xl text-[#ff6500]">
              What We Bring to <span className="italic font-serif text-[#ff6500]">Your Growth.</span>
            </h2>
            <p className="mt-2 text-xs font-semibold tracking-wider text-zinc-500 uppercase sm:text-sm">
              Solutions for Every Growth Stage —
            </p>
          </div>

          {/* CIRCULAR 3-CARD CAROUSEL FRAME (DRAG OR CLICK) */}
          <div className="relative flex h-[420px] w-full max-w-xs items-center justify-center sm:max-w-md md:max-w-4xl">
            {allServices.map((service, index) => {
              const cardProps = getCardProps(index);

              return (
                <motion.div
                  key={service.id}
                  drag={cardProps.isCenter ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(e, { offset, velocity }) => {
                    if (offset.x < -50 || velocity.x < -300) {
                      handleNext();
                    } else if (offset.x > 50 || velocity.x > 300) {
                      handlePrev();
                    }
                  }}
                  onClick={() => {
                    if (!cardProps.isCenter) setActiveIndex(index);
                  }}
                  animate={{
                    x: cardProps.x,
                    y: cardProps.y,
                    scale: cardProps.scale,
                    opacity: cardProps.opacity,
                    zIndex: cardProps.zIndex,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 220,
                    damping: 24,
                  }}
                  className={`absolute w-[280px] sm:w-[320px] min-h-[360px] rounded-3xl p-6 shadow-2xl border flex flex-col justify-between items-center text-center cursor-grab active:cursor-grabbing select-none transition-colors duration-700 ${
                    cardProps.isCenter
                      ? "bg-[#ff6500] text-white border-[#ff6500] shadow-orange-500/20"
                      : "bg-white text-zinc-900 border-zinc-200"
                  }`}
                >
                  {/* Title & Description */}
                  <div className="flex flex-col items-center w-full">
                    <h3
                      className={`text-xl sm:text-2xl font-black tracking-tight ${
                        cardProps.isCenter ? "text-white" : "text-[#ff6500]"
                      }`}
                    >
                      {service.title}
                    </h3>

                    <div
                      className={`w-12 h-[2px] my-3 ${
                        cardProps.isCenter ? "bg-white/60" : "bg-[#ff6500]"
                      }`}
                    />

                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        cardProps.isCenter ? "text-white/90" : "text-zinc-600"
                      }`}
                    >
                      {service.description}
                    </p>
                  </div>

                  {/* Icon Box */}
                  <div
                    className={`p-3 rounded-2xl ${
                      cardProps.isCenter
                        ? "bg-white/15 text-white"
                        : "bg-orange-50 text-[#ff6500]"
                    }`}
                  >
                    {service.icon}
                  </div>

                  {/* Ticker label */}
                  <div
                    className={`w-full overflow-hidden border-t pt-2 ${
                      cardProps.isCenter ? "border-white/20" : "border-zinc-100"
                    }`}
                  >
                    <p
                      className={`text-[10px] font-bold tracking-widest uppercase truncate ${
                        cardProps.isCenter ? "text-white/80" : "text-orange-500/80"
                      }`}
                    >
                      • {service.title} • {service.title}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* --- ORIGINAL SINGLE IMAGE SPLIT COVER OVERLAY --- */}
        <motion.div
          style={{ opacity: splitOpacity }}
          className="pointer-events-none absolute inset-0 z-40 flex h-full w-full overflow-hidden"
        >
          {/* Left Split Half */}
          <motion.div
            style={{ x: leftSplitX }}
            className="relative flex h-full w-1/2 items-center justify-end overflow-hidden bg-black"
          >
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80"
              alt="Services Split Left"
              className="absolute left-0 top-0 h-full w-[200%] max-w-none object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-black/40" />
            <h2 className="relative z-10 text-3xl font-black text-[#ff6500] tracking-tight sm:text-5xl md:text-6xl drop-shadow-md">
              OUR SE
            </h2>
          </motion.div>

          {/* Right Split Half */}
          <motion.div
            style={{ x: rightSplitX }}
            className="relative flex h-full w-1/2 items-center justify-start overflow-hidden bg-black"
          >
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80"
              alt="Services Split Right"
              className="absolute right-0 top-0 h-full w-[200%] max-w-none object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-black/40" />
            <h2 className="relative z-10 text-3xl font-black text-[#ff6500] tracking-tight sm:text-5xl md:text-6xl drop-shadow-md">
              RVICES
            </h2>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}