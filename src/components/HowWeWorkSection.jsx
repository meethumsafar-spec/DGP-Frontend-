import { motion } from "framer-motion";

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

export default function HowWeWorkSection({ theme = "light" }) {
  const isDark = theme === "dark";

  // Dynamic Theme Class Styles
  const bgStyle = isDark 
    ? "bg-[#040814] text-white selection:bg-[#ffc700] selection:text-[#040814]" 
    : "bg-[#f8fafc] text-slate-900 selection:bg-[#ff6500] selection:text-white";

  const dotMeshStyle = isDark 
    ? "bg-[radial-gradient(#1e293b_1px,transparent_1px)] opacity-40" 
    : "bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] opacity-60";

  const primaryAccent = isDark ? "text-[#ffc700]" : "text-[#ff6500]";
  const secondaryText = isDark ? "text-slate-300" : "text-slate-600";
  
  const cardBgStyle = isDark
    ? "bg-[#101728]/90 border-[#1e2d4a] text-white hover:border-[#38bdf8]/50 hover:shadow-[0_0_25px_rgba(56,189,248,0.2)]"
    : "bg-white/90 border-slate-200 text-slate-900 shadow-xl hover:border-[#ff6500]/50 hover:shadow-[0_10px_30px_rgba(255,101,0,0.15)]";

  const cardImageBorder = isDark ? "border-[#1e2d4a]" : "border-slate-200";
  const svgConnectorStroke = isDark ? "#38bdf8" : "#6366f1";

  return (
    <section className={`relative min-h-screen px-6 py-24 transition-colors duration-500 lg:px-16 ${bgStyle}`}>
      {/* Background Dot Grid Mesh Overlay */}
      <div className={`pointer-events-none absolute inset-0 [background-size:24px_24px] ${dotMeshStyle}`} />

      <div className="relative z-10 mx-auto max-w-7xl">
        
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
              <span className={primaryAccent}>HOW WE</span>{" "}
              <span className={isDark ? "text-white" : "text-slate-900"}>WORK</span>
            </h2>
          </div>
          <p className={`max-w-xs text-xs font-semibold tracking-wider uppercase sm:text-sm ${primaryAccent}`}>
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
                      stroke={svgConnectorStroke}
                      strokeOpacity="0.6"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                      fill="none"
                    />
                    {/* Arrowhead pointing downward-right */}
                    <path
                      d="M40 22 L48 27 L48 18"
                      stroke={svgConnectorStroke}
                      strokeOpacity="0.8"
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
                className={`group relative flex w-full flex-col overflow-hidden rounded-2xl border backdrop-blur-md transition-all duration-300 ${cardBgStyle}`}
              >
                {/* TOP IMAGE TRAY (Expands on hover) */}
                <motion.div
                  variants={{
                    initial: { height: 0, opacity: 0 },
                    hover: { height: "180px", opacity: 1 },
                  }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className={`overflow-hidden border-b ${cardImageBorder}`}
                >
                  <img
                    src={step.image}
                    alt={step.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </motion.div>

                {/* TEXT CONTENT BLOCK */}
                <div className="flex flex-col justify-center p-6 text-center sm:text-left">
                  <span className={`text-xs font-mono font-bold mb-1 ${primaryAccent}`}>
                    {step.id}
                  </span>
                  <h3 className={`text-xl font-black tracking-tight sm:text-2xl ${primaryAccent}`}>
                    {step.title}
                  </h3>
                  <p className={`mt-2 text-xs font-medium leading-snug sm:text-sm ${secondaryText}`}>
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
          className={`mt-20 max-w-sm text-xs font-semibold leading-relaxed uppercase tracking-wide sm:text-sm ${primaryAccent}`}
        >
          Built around your goals. Refined by data.
          <br />
          Focused on growth.
        </motion.div>

      </div>
    </section>
  );
}