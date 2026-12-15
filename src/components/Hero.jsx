import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "motion/react";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

import Orb from "./Orb";
import Marquee from "./Marquee";

export default function Hero() {
  const heroRef = useRef(null);

  // ==========================================
  // SCROLL PROGRESS
  // ==========================================

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  // ==========================================
  // MOUSE PARALLAX
  // ==========================================

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 80,
    damping: 22,
    mass: 0.8,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 80,
    damping: 22,
    mass: 0.8,
  });

  const orbX = useTransform(smoothX, [-700, 700], [-18, 18]);
  const orbY = useTransform(smoothY, [-450, 450], [-18, 18]);

  // ==========================================
  // MOUSE MOVE
  // ==========================================

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x =
      event.clientX -
      rect.left -
      rect.width / 2;

    const y =
      event.clientY -
      rect.top -
      rect.height / 2;

    mouseX.set(x);
    mouseY.set(y);
  };

  return (
    <>
      {/* ==========================================
          HERO SCROLL TRACK
      ========================================== */}

      <section
        ref={heroRef}
        id="home"
        className="dgp-hero-track relative h-[100vh] w-full bg-[#171717]"
      >
        {/* ==========================================
            STICKY 100VH HERO
        ========================================== */}

        <div
          onMouseMove={handleMouseMove}
          className="dgp-responsive-hero sticky top-0 flex h-[100svh] w-full overflow-hidden bg-[#171717] text-white"
        >
          {/* ==========================================
              BACKGROUND GLOW
          ========================================== */}

          <motion.div
            style={{
              x: smoothX,
              y: smoothY,
            }}
            className="pointer-events-none absolute -right-[12%] top-[5%] h-[500px] w-[500px] rounded-full bg-[#ff6500]/[0.05] blur-[130px] sm:h-[600px] sm:w-[600px] lg:h-[700px] lg:w-[700px]"
          />

          {/* ==========================================
              SECONDARY GLOW
          ========================================== */}

          <div className="pointer-events-none absolute -bottom-[25%] -left-[15%] h-[500px] w-[500px] rounded-full bg-[#ff6500]/[0.025] blur-[130px]" />

          {/* ==========================================
              GRID
          ========================================== */}

          <div className="pointer-events-none absolute inset-0 opacity-[0.018] [background-image:linear-gradient(rgba(255,255,255,.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.7)_1px,transparent_1px)] [background-size:90px_90px]" />

          {/* ==========================================
              MAIN CONTENT
          ========================================== */}

          <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] items-center px-5 pb-28 pt-28 sm:px-8 md:px-10 lg:px-12 xl:px-16">
            <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 xl:gap-10">

              {/* ==========================================
                  LEFT CONTENT
              ========================================== */}

              <div className="relative z-20">

                {/* HEADING */}

                <motion.h1
                  initial={{
                    opacity: 0,
                    y: 70,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 1,
                    delay: 0.25,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="max-w-[850px] text-[48px] font-extrabold leading-[0.94] tracking-[-2.5px] text-[#ff6500] sm:text-[58px] md:text-[70px] lg:text-[76px] xl:text-[88px] 2xl:text-[96px]"
                >
                  Your Business.
                  <br />

                  <span className="whitespace-nowrap">
                    Our Growth{" "}

                    <motion.span
                      initial={{
                        opacity: 0,
                        x: 35,
                        rotate: -12,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                        rotate: -4,
                      }}
                      transition={{
                        duration: 1,
                        delay: 0.7,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block font-['Caveat'] text-[55px] font-bold tracking-[-2px] sm:text-[65px] md:text-[77px] lg:text-[82px] xl:text-[94px] 2xl:text-[102px]"
                    >
                      Strategy.
                    </motion.span>
                  </span>
                </motion.h1>

                {/* DESCRIPTION */}

                <motion.p
                  initial={{
                    opacity: 0,
                    y: 25,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.7,
                    delay: 0.95,
                  }}
                  className="mt-6 max-w-[440px] text-[14px] font-medium leading-[1.25] text-white/95 sm:text-[15px] md:text-[16px] lg:text-[17px]"
                >
                  SEO, Paid Media, Social & Web –
                  <br />
                  Connected by one strategy
                  <br />
                  built around your growth.
                </motion.p>

                {/* START GROWING */}

                <motion.a
                  href="#services"
                  initial={{
                    opacity: 0,
                    x: -30,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    duration: 0.7,
                    delay: 1.15,
                  }}
                  whileHover={{
                    x: 8,
                  }}
                  className="mt-7 flex w-fit items-center gap-1.5 text-[22px] font-medium text-white"
                >
                  Start Growing

                  <ArrowUpRight
                    size={25}
                    strokeWidth={2}
                  />
                </motion.a>

                {/* CTA */}

                <motion.a
                  href="#contact"
                  initial={{
                    opacity: 0,
                    y: 15,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.6,
                    delay: 1.3,
                  }}
                  whileHover={{
                    scale: 1.04,
                    boxShadow:
                      "0 12px 40px rgba(255,101,0,.35)",
                  }}
                  whileTap={{
                    scale: 0.96,
                  }}
                  className="mt-2 inline-flex rounded-md bg-[#ff6500] px-5 py-2.5 text-[13px] font-semibold text-white"
                >
                  Connect with us
                </motion.a>
              </div>

              {/* ==========================================
                  ORB AREA
              ========================================== */}

              <div className="relative flex h-[280px] w-full items-center justify-center sm:h-[320px] md:h-[360px] lg:h-[400px] xl:h-[420px]">

                {/* ==========================================
                    ORB
                ========================================== */}

                <motion.div
                  style={{
                    x: orbX,
                    y: orbY,
                  }}
                  className="relative flex h-[220px] w-[220px] items-center justify-center sm:h-[240px] sm:w-[240px] md:h-[280px] md:w-[280px] lg:h-[320px] lg:w-[320px] xl:h-[340px] xl:w-[340px]"
                >
                  <Orb
                    hoverIntensity={2}
                    rotateOnHover
                    hue={0}
                    forceHoverState={false}
                    backgroundColor="#000000"
                  />
                </motion.div>

                {/* ==========================================
                    GROWTH LABEL
                ========================================== */}

                <motion.div
                  animate={{
                    opacity: [0.15, 0.7, 0.15],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute right-[5%] top-[15%] hidden text-[9px] tracking-[4px] text-orange-300/50 lg:block"
                >
                  GROWTH
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
