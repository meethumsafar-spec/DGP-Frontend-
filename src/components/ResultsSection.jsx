import { motion, useInView, animate } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";

const stats = [
  { id: 1, value: 2000, suffix: "+", label: "Projects Delivered" },
  { id: 2, value: 10, suffix: "+", label: "Years Experience" },
  { id: 3, value: 92, suffix: "%", label: "Client Retention" },
  { id: 4, value: "4.7", suffix: "", label: "Client Rating", isStatic: true, isRating: true },
];

function Counter({ value, suffix, isStatic, isRating }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState(isStatic ? value : 0);

  useEffect(() => {
    if (isStatic) return; // Skip animation for static values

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
      setDisplayValue(0);
    }
  }, [isInView, value, isStatic]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center">
      <div className="flex items-center gap-1.5">
        <span className="text-4xl font-extrabold sm:text-5xl text-[#ff6500]">
          {displayValue}
          {suffix}
        </span>
      </div>
      
      {isRating && (
        <div className="flex items-center gap-1 mt-2 text-amber-500">
          <FaStar className="w-5 h-5" />
          <FaStar className="w-5 h-5" />
          <FaStar className="w-5 h-5" />
          <FaStar className="w-5 h-5" />
          <FaStarHalfAlt className="w-5 h-5" />
        </div>
      )}
    </div>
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
    <section className="relative w-full bg-[#fffaf5] px-6 pt-10 py-8 text-zinc-900 lg:px-8 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        
        {/* --- HEADER TITLE & SUBTITLE --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-8"
        >
          <h2 className="text-4xl font-black tracking-tight sm:text-6xl md:text-7xl text-[#ff6500]">
            Results That Build{" "}
            <span className="italic font-serif text-[#ff6500]">Trust</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm font-semibold leading-relaxed text-zinc-600 sm:text-base md:text-lg">
            We combine strategy, design, SEO and paid media to turn visibility into measurable business growth.
          </p>
        </motion.div>

        {/* --- STATS CARDS GRID --- */}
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
              <Counter 
                value={stat.value} 
                suffix={stat.suffix} 
                isStatic={stat.isStatic} 
                isRating={stat.isRating} 
              />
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