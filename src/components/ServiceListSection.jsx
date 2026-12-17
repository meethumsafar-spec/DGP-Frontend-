import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const servicesList = [
  {
    id: "seo",
    title: "SEO Service",
    link: "/services/seo-service",
    graphic: (
      <div className="relative flex items-center justify-center p-3 rounded-2xl bg-white shadow-xl border border-orange-100">
        <div className="absolute -left-3 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#ff6500] text-white shadow-md">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v8M8 12h8" />
          </svg>
        </div>
        <div className="flex flex-col items-center px-4 py-2">
          <span className="text-xs font-black tracking-widest text-[#ff6500]">SEO</span>
          <svg className="w-10 h-10 text-zinc-700 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <path d="M8 21h8M12 17v4" />
          </svg>
        </div>
      </div>
    ),
  },
  {
    id: "smm",
    title: "Social Media Marketing",
    link: "/services/social-media-marketing",
    graphic: (
      <div className="relative flex items-center justify-center p-3 rounded-2xl bg-white shadow-xl border border-orange-100">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="p-2 rounded-xl bg-orange-100 text-[#ff6500]">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </div>
          <div className="flex flex-col text-left">
            <span className="text-xs font-bold text-zinc-800">Engagement</span>
            <span className="text-[10px] text-emerald-500 font-semibold">+148% Growth</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "email",
    title: "Email Marketing",
    link: "/services/email-marketing",
    graphic: (
      <div className="relative flex items-center justify-center p-3 rounded-2xl bg-white shadow-xl border border-orange-100">
        <div className="flex items-center gap-2 px-3 py-2">
          <div className="p-2 rounded-xl bg-amber-100 text-amber-600">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div className="text-xs font-black text-zinc-700">99.4% Delivered</div>
        </div>
      </div>
    ),
  },
  {
    id: "local-seo",
    title: "Local SEO Service",
    link: "/services/local-seo-service",
    graphic: (
      <div className="relative flex items-center justify-center p-3 rounded-2xl bg-white shadow-xl border border-orange-100">
        <div className="flex items-center gap-2 px-3 py-2">
          <div className="p-2 rounded-xl bg-orange-50 text-[#ff6500]">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M12 21s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 7.2c0 7.3-8 11.8-8 11.8z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <span className="text-xs font-bold text-zinc-800">Rank #1 Nearby</span>
        </div>
      </div>
    ),
  },
  {
    id: "web-dev",
    title: "Web Design & Development",
    link: "/services/web-design-development",
    graphic: (
      <div className="relative flex items-center justify-center p-3 rounded-2xl bg-white shadow-xl border border-orange-100">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="p-2 rounded-xl bg-zinc-900 text-white">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
            </svg>
          </div>
          <div className="text-xs font-bold text-zinc-800">100% Responsive</div>
        </div>
      </div>
    ),
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const rowVariants = {
  hidden: { opacity: 0, y: 35, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function ServiceListSection() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const navigate = useNavigate();

  return (
    <section className="relative w-full bg-[#fffaf5] px-6 pt-8 py-2 text-zinc-900 lg:px-8 overflow-hidden">
      <div className="mx-auto max-w-5xl">
        
        {/* LIST CONTAINER WITH REPEATED SCROLL TRIGGER */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-60px" }}
          className="relative flex flex-col border-t border-zinc-300"
        >
          {servicesList.map((service, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <motion.div
                key={service.id}
                variants={rowVariants}
                onClick={() => navigate(service.link)}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative border-b border-zinc-300 transition-colors duration-300 cursor-pointer overflow-visible"
              >
                {/* ANIMATED BACKGROUND HIGHLIGHT RECTANGLE */}
                <motion.div
                  className="absolute inset-0 bg-orange-500/5 rounded-2xl pointer-events-none"
                  initial={{ opacity: 0, scaleY: 0.8 }}
                  animate={{ opacity: isHovered ? 1 : 0, scaleY: isHovered ? 1 : 0.8 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                />

                {/* FLOATING HOVER GRAPHIC PREVIEW WITH SPRING ANIMATION */}
                <AnimatePresence mode="wait">
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 15, scale: 0.85, rotate: -3 }}
                      animate={{ opacity: 1, y: -20, scale: 1, rotate: 0 }}
                      exit={{ opacity: 0, y: 10, scale: 0.85, rotate: 2 }}
                      transition={{ type: "spring", stiffness: 350, damping: 25 }}
                      className="pointer-events-none absolute right-24 top-0 z-30 hidden md:block"
                    >
                      {service.graphic}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ROW CONTENT */}
                <div className="relative z-10 flex items-center justify-between py-7 px-4 sm:px-6">
                  
                  {/* LEFT CONTENT: NUMBER + TITLE */}
                  <div className="flex items-center gap-6 sm:gap-8">
                    
                    {/* ANIMATED INDEX NUMBER */}
                    <motion.span
                      animate={{
                        color: isHovered ? "#ff6500" : "#a1a1aa",
                        scale: isHovered ? 1.1 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                      className="text-sm font-black tracking-widest uppercase font-mono"
                    >
                      0{index + 1}
                    </motion.span>

                    {/* TITLE WITH SLIDE AND COLOR ANIMATION */}
                    <motion.h3
                      animate={{ x: isHovered ? 12 : 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className={`text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl transition-colors duration-300 ${
                        isHovered ? "text-[#ff6500]" : "text-zinc-800"
                      }`}
                    >
                      {service.title}
                    </motion.h3>
                  </div>

                  {/* RIGHT ARROW ICON WITH ROTATION AND SCALE ANIMATION */}
                  <motion.div
                    animate={{
                      rotate: isHovered ? 45 : 0,
                      scale: isHovered ? 1.25 : 1,
                      x: isHovered ? 4 : 0,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className={`p-2 transition-colors duration-300 ${
                      isHovered ? "text-[#ff6500]" : "text-zinc-400"
                    }`}
                  >
                    <svg
                      className="w-8 h-8 sm:w-9 sm:h-9"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M7 17L17 7M17 7H7M17 7V17"
                      />
                    </svg>
                  </motion.div>

                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
