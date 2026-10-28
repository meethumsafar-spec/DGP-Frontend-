import {
  Trophy,
  Target,
  Users,
  TrendingUp,
} from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import ManVideo from "../assets/standing-man.mp4";
import { Link } from "react-router-dom";

const personLabels = [
  {
    text: "SEO",
    className: "right-[55%] top-[12%] sm:right-[58%] sm:top-[18%]",
    lineClass: "w-10 rotate-[-15deg] right-[47%] top-[19%] sm:w-16 sm:right-[48%] sm:top-[24%]",
  },
  {
    text: "Web & App Development",
    className: "right-[-2%] top-[22%] sm:right-[2%] sm:top-[22%]",
    lineClass: "w-8 rotate-[10deg] right-[27%] top-[28%] sm:w-20 sm:right-[24%] sm:top-[28%]",
  },
  {
    text: "Digital Marketing",
    className: "right-[-2%] top-[42%] sm:right-[5%] sm:top-[40%]",
    lineClass: "w-8 rotate-[5deg] right-[25%] top-[45%] sm:w-14 sm:right-[20%] sm:top-[43%]",
  },
  {
    text: "Social Media Marketing",
    className: "left-[-2%] top-[58%] sm:left-[15%] sm:top-[54%]",
    lineClass: "w-8 rotate-[-10deg] left-[27%] top-[55%] sm:w-20 sm:left-[32%] sm:top-[51%]",
  },
  {
    text: "Google ADS",
    className: "left-[-2%] top-[35%] sm:left-[20%] sm:top-[34%]",
    lineClass: "w-8 rotate-[-20deg] left-[27%] top-[39%] sm:w-14 sm:left-[32%] sm:top-[38%]",
  },
];

const BackgroundPattern = () => (
  <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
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
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="bhagwa-dot-grid"
            width="56"
            height="56"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="28"
              cy="28"
              r="1.75"
              className="fill-orange-600/30"
            />
            <path
              d="M 28 28 L 84 28 M 28 28 L 28 84"
              fill="none"
              stroke="rgba(234, 88, 12, 0.08)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bhagwa-dot-grid)" />
      </svg>
    </motion.div>
  </div>
);

const AboutUsSection = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const section = video?.closest("section");
    if (!video || !section) return;

    video.muted = true;
    video.playsInline = true;
    video.loop = true;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (video.preload === "none") {
          video.preload = "metadata";
          video.load();
        }
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }, { threshold: 0.1 });

    observer.observe(section);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-white py-12 pb-0 lg:py-20 lg:pb-0">
      <BackgroundPattern />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            className="flex flex-col justify-center lg:col-span-7"
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <div className="mb-4 flex flex-col">
              <h2 className="text-4xl font-black uppercase tracking-tight sm:text-5xl lg:text-6xl">
                <span className="text-orange-600">ABOUT</span>{" "}
                <span className="text-neutral-900">US</span>
              </h2>

              <span className="mt-1 text-[11px] font-bold uppercase tracking-[0.25em] text-orange-600">
                DIGITAL GROWTH PARTNER
              </span>
            </div>

            <h3 className="mb-4 text-2xl font-bold leading-snug tracking-tight text-neutral-900 sm:text-3xl lg:text-[34px]">
              We turn digital presence into <br />
              business growth.
            </h3>

            <p className="mb-8 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
              At Digital Growth Partner, strategy, creativity and performance
              come together to turn visibility into leads, customers and
              sustainable growth.
            </p>

            <motion.div
              className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4"
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.3 }}
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1,
                  },
                },
              }}
            >
              {[
                {
                  icon: Trophy,
                  title: '10+',
                  sub: 'Years',
                  desc: 'Digital Marketing Experience',
                },
                {
                  icon: Target,
                  title: '6+',
                  sub: 'Years',
                  desc: 'Experienced Specialists',
                },
                {
                  icon: Users,
                  title: '360°',
                  sub: '',
                  desc: 'Digital Growth Solutions',
                },
                {
                  icon: TrendingUp,
                  title: 'Results Focused',
                  sub: '',
                  desc: 'Strategy & Execution',
                },
              ].map((card, index) => (
                <motion.div
                  key={index}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.5,
                        ease: 'easeOut',
                      },
                    },
                  }}
                  className="group flex flex-col items-center rounded-2xl border border-orange-400/40 bg-white p-4 text-center shadow-sm transition-all duration-300 hover:bg-[#ff6a00] hover:shadow-md"
                >
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600 transition-colors duration-300 group-hover:bg-white group-hover:text-[#ff6a00]">
                    <card.icon className="h-5 w-5" />
                  </div>

                  <h4 className="text-xl font-black text-neutral-900 transition-colors duration-300 group-hover:text-white sm:text-2xl">
                    {card.title}
                  </h4>

                  {card.sub && (
                    <span className="mb-1 text-xs font-bold text-neutral-800 transition-colors duration-300 group-hover:text-white">
                      {card.sub}
                    </span>
                  )}

                  <p className="mt-1 text-[11px] leading-tight text-neutral-500 transition-colors duration-300 group-hover:text-white">
                    {card.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            <div className="flex flex-wrap items-center gap-6">
              <Link
                to="/contact-us "
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-600/25 transition-all hover:from-orange-700 hover:to-amber-600"
              >
                let’s grow your brand
              </Link>

              <a
                href="#team"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 transition-colors hover:text-orange-600"
              >
                Meet our team

                <span className="inline-flex items-center">
                  <span className="inline-block h-2 w-2 rounded-full bg-orange-500 transition-transform group-hover:scale-125" />
                  <span className="inline-block h-[2px] w-[12.2rem] bg-orange-500 transition-all group-hover:w-8" />
                </span>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="relative flex min-h-[420px] items-center justify-center lg:col-span-5 lg:min-h-[480px]"
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{
              duration: 0.9,
              type: "spring",
              stiffness: 80,
              damping: 15,
            }}
          >
            <div className="relative flex h-full w-full items-center justify-center">
              <video
                ref={videoRef}
                src={ManVideo}
                muted
                loop
                playsInline
                preload="none"
                controls={false}
                disablePictureInPicture
                disableRemotePlayback
                className="relative z-20 h-auto w-[210px] object-contain sm:w-[290px] lg:w-[330px]"
                aria-label="Digital marketing specialist"
              />

              {personLabels.map(({ text, className, lineClass }, index) => (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.2 + index * 0.1,
                    type: "spring",
                  }}
                >
                  <div
                    className={`absolute border-t border-dashed border-orange-400/60 pointer-events-none ${lineClass}`}
                  />

                  <div
                    className={`absolute z-30 ${className}`}
                  >
                    <div className="whitespace-nowrap rounded-md border border-neutral-900/15 bg-white/95 px-2 py-1 text-[9px] font-semibold text-neutral-800 shadow-md backdrop-blur-md sm:px-3 sm:py-1.5 sm:text-[11px]">
                      {text}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
