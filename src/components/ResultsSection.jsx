import { motion, useInView, animate } from "motion/react";
import { useEffect, useRef, useState } from "react";

const stats = [
  { id: 1, value: 100, suffix: "+", label: "Projects Delivered" },
  { id: 2, value: 15, suffix: "+", label: "Years Experience" },
  { id: 3, value: 10, suffix: "+", label: "Global Awards" },
  { id: 4, value: 5, suffix: " ★★★★★", label: "Client Rating" },
];

function Counter({ value, suffix }) {
  const ref = useRef(null);
  // once: false allows the counter animation to repeat every time it enters the viewport
  const isInView = useInView(ref, { once: false, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration: 2,
        ease: [0.16, 1, 0.3, 1],
        onUpdate(latest) {
          setDisplayValue(Math.floor(latest));
        },
      });
      return () => controls.stop();
    } else {
      // Reset value when scrolling away so it animates fresh upon re-entering
      setDisplayValue(0);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="text-4xl font-extrabold sm:text-5xl text-[#ff6500]">
      {displayValue}
      {suffix}
    </span>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] },
  },
};

export default function ResultsSection() {
  return (
    <section className="relative w-full bg-[#fffaf5] px-6 py-20 text-zinc-900 lg:px-16 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        
        {/* --- HEADER TITLE & SUBTITLE (once: false for repeat animation) --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-black tracking-tight sm:text-6xl md:text-7xl text-[#ff6500]">
            Results That Build{" "}
            <span className="italic font-serif text-[#ff6500]">Trust</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm font-semibold leading-relaxed text-zinc-600 sm:text-base md:text-lg">
            We combine strategy, design, SEO and paid media to turn visibility into measurable business growth.
          </p>
        </motion.div>

        {/* --- STATS CARDS GRID WITH REPEATED SCROLL TRIGGER --- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-80px" }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.id}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              className="flex flex-col items-center justify-center rounded-2xl border-2 border-[#ff6500] bg-white p-6 text-center shadow-lg transition-shadow duration-300 hover:shadow-orange-500/15"
            >
              <Counter value={stat.value} suffix={stat.suffix} />
              <p className="mt-2 text-xs font-bold tracking-wide text-zinc-600 uppercase sm:text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}