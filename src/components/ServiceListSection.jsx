import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

const servicesList = [
  {
    id: "seo",
    title: "SEO Service",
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
      staggerChildren: 0.12,
    },
  },
};

const rowVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] },
  },
};

export default function ServiceListSection() {
  const [hoveredIndex, setHoveredIndex] = useState(0);

  return (
    <section className="relative w-full bg-[#fffaf5] px-6 py-20 text-zinc-900 lg:px-20 overflow-hidden">
      <div className="mx-auto max-w-5xl">
        
        {/* LIST CONTAINER WITH SCROLL TRIGGER */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative flex flex-col border-t border-zinc-800/80"
        >
          {servicesList.map((service, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <motion.div
                key={service.id}
                variants={rowVariants}
                onMouseEnter={() => setHoveredIndex(index)}
                className="group relative border-b border-zinc-800/80 transition-colors duration-300 hover:bg-orange-500/5"
              >
                {/* FLOATING HOVER GRAPHIC PREVIEW */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 15, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.9 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="pointer-events-none absolute right-16 -top-12 z-30 hidden md:block"
                    >
                      {service.graphic}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ROW CONTENT */}
                <div className="flex items-center justify-between py-6 px-4 cursor-pointer">
                  {/* TITLE WITH SLIDE ANIMATION */}
                  <motion.h3
                    animate={{ x: isHovered ? 12 : 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className={`text-2xl font-bold tracking-tight sm:text-3xl transition-colors duration-300 ${
                      isHovered ? "text-[#ff6500]" : "text-zinc-800"
                    }`}
                  >
                    {service.title}
                  </motion.h3>

                  {/* ARROW ICON WITH ROTATION ANIMATION */}
                  <motion.div
                    animate={{
                      rotate: isHovered ? 45 : 0,
                      scale: isHovered ? 1.2 : 1,
                    }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className={`p-2 transition-colors duration-300 ${
                      isHovered ? "text-[#ff6500]" : "text-zinc-700"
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