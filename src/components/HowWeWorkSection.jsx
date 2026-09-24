import { motion } from "motion/react";

const steps = [
  {
    id: "01",
    title: "UNDERSTAND",
    desc: "We learn your business, audience, goals and competition.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "02",
    title: "STRATEGIZE",
    desc: "We build a focused growth plan across SEO, GEO, AEO, AI Search & Paid Media.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "03",
    title: "OPTIMIZATION",
    desc: "Our team turns strategy into campaigns, content, creative and technical action.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "04",
    title: "GROWTH",
    desc: "We track what works, improve continuously and scale what drives growth.",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 1, 0.5, 1],
    },
  },
};

export default function HowWeWorkSection() {
  return (
    <section className="relative min-h-screen bg-[#0c0a09] px-6 py-24 text-white lg:px-16">
      <div className="mx-auto max-w-7xl">
        
        {/* --- HEADER TITLE & SUBTITLE --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <h2 className="text-5xl font-black tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
              <span className="text-[#ff6500]">HOW WE</span>{" "}
              <span className="text-zinc-600">WORK</span>
            </h2>
          </div>
          <p className="max-w-xs text-xs font-semibold tracking-wider text-[#ff6500] uppercase sm:text-sm">
            Clear strategy. Smart execution. Continuous growth.
          </p>
        </motion.div>

        {/* --- STAIR-STEPPED CARDS GRID WITH DOWNWARD-POINTING TOP ARROWS --- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4"
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              variants={cardVariants}
              className={`relative flex flex-col ${
                index === 1
                  ? "lg:mt-12"
                  : index === 2
                  ? "lg:mt-24"
                  : index === 3
                  ? "lg:mt-36"
                  : ""
              }`}
            >
              {/* CONNECTOR ARROW POINTING DOWNWARDS */}
              {index < steps.length - 1 && (
                <div className="pointer-events-none absolute -right-6 top-4 hidden z-20 lg:block transform translate-x-1/2">
                  <svg
                    width="54"
                    height="36"
                    viewBox="0 0 54 36"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Curved dashed line dipping down */}
                    <path
                      d="M2 4 C 18 2, 36 10, 48 26"
                      stroke="#ffffff"
                      strokeOpacity="0.4"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                      fill="none"
                    />
                    {/* Arrowhead pointing downward-right */}
                    <path
                      d="M40 22 L48 27 L48 18"
                      stroke="#ffffff"
                      strokeOpacity="0.4"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}

              {/* CARD CONTAINER WITH TOP EXPANDING IMAGE */}
              <motion.div
                initial="initial"
                whileHover="hover"
                className="group relative flex w-full flex-col overflow-hidden rounded-2xl bg-white text-black shadow-2xl transition-all duration-300"
              >
                {/* TOP IMAGE TRAY (Expands on hover) */}
                <motion.div
                  variants={{
                    initial: { height: 0, opacity: 0 },
                    hover: { height: "180px", opacity: 1 },
                  }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden border-b border-black/10"
                >
                  <img
                    src={step.image}
                    alt={step.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </motion.div>

                {/* TEXT CONTENT BLOCK */}
                <div className="flex flex-col justify-center p-6 text-center sm:text-left">
                  <h3 className="text-xl font-black tracking-tight text-[#ff6500] sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs font-medium leading-snug text-zinc-600 sm:text-sm">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* --- BOTTOM FOOTER TEXT --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-20 max-w-sm text-xs font-semibold leading-relaxed text-[#ff6500] uppercase tracking-wide sm:text-sm"
        >
          Built around your goals. Refined by data.
          <br />
          Focused on growth.
        </motion.div>

      </div>
    </section>
  );
}