import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import userClickImg from "../assets/user-click.png";

export default function InteractiveScrollSection() {
  const containerRef = useRef(null);

  /*
   * Track scroll progress through this pinned container
   */
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  /*
   * 1. Standing Object Motion & Exit Fade
   * - 0.00 to 0.25: Scales up in the center
   * - 0.25 to 0.50: Moves up to top-right
   * - 0.55 to 0.70: Fades out completely once images and text appear
   */
  const objectScale = useTransform(scrollYProgress, [0, 0.25, 0.5], [0.5, 1.1, 0.85]);
  const objectX = useTransform(scrollYProgress, [0, 0.25, 0.5], ["0%", "0%", "28%"]);
  const objectY = useTransform(scrollYProgress, [0, 0.25, 0.5], ["15vh", "0vh", "-22vh"]);
  const objectOpacity = useTransform(scrollYProgress, [0.52, 0.68], [1, 0]);

  /*
   * 2. Left Image Gallery Reveal
   * - 0.35 to 0.55: Fades in and slides up from bottom
   */
  const galleryOpacity = useTransform(scrollYProgress, [0.35, 0.55], [0, 1]);
  const galleryY = useTransform(scrollYProgress, [0.35, 0.55], [80, 0]);

  /*
   * 3. Right Text Content Reveal
   * - 0.50 to 0.70: Fades in directly on the right side
   */
  const textOpacity = useTransform(scrollYProgress, [0.5, 0.7], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.5, 0.7], [50, 0]);

  return (
    <section ref={containerRef} className="relative h-[250vh] bg-[#0c0a09] text-white">
      {/* Sticky Viewport Frame */}
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-4 md:px-12">
        
        {/* Main Grid Layout */}
        <div className="relative grid h-full w-full max-w-7xl grid-cols-1 items-center gap-8 md:grid-cols-12">
          
          {/* LEFT SIDE: Image Gallery */}
          <motion.div
            style={{
              opacity: galleryOpacity,
              y: galleryY,
            }}
            className="grid grid-cols-12 gap-3 md:col-span-7 lg:col-span-7"
          >
            {/* Main Large Image */}
            <div className="col-span-8 overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=500&q=80"
                alt="Team Strategy"
                className="h-[320px] sm:h-[400px] w-full object-cover"
              />
            </div>

            {/* Sub-Images Stack */}
            <div className="col-span-4 flex flex-col justify-between gap-3">
              <div className="overflow-hidden rounded-2xl border border-white/10 shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=500&q=80"
                  alt="Analytics"
                  className="h-[155px] sm:h-[194px] w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/10 shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=500&q=80"
                  alt="Meeting"
                  className="h-[155px] sm:h-[194px] w-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Text Content */}
          <div className="flex flex-col justify-end pb-12 md:col-span-5 lg:col-span-5">
            <motion.div
              style={{
                opacity: textOpacity,
                y: textY,
              }}
              className="mt-[60px] space-y-4 md:mt-[40px]"
            >
              <span className="inline-block rounded-full bg-[#ff6500]/15 px-3 py-1 text-xs font-semibold tracking-wider text-[#ff6500] uppercase">
                Digital Excellence
              </span>
              
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Transforming Ideas Into Digital Dominance
              </h2>

              <p className="text-sm text-neutral-300 leading-relaxed sm:text-base">
                We craft tailored marketing strategies that generate qualified leads, boost conversions, and elevate your brand's presence across every digital channel.
              </p>

              <div className="pt-2">
                <button className="rounded-xl bg-[#ff6500] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#ff6500]/20 transition-all hover:bg-[#e05900]">
                  Get Started
                </button>
              </div>
            </motion.div>
          </div>

        </div>

        {/* 3D STANDING CHARACTER / OBJECT (Fades out when scroll reaches images/text) */}
        <motion.div
          style={{
            scale: objectScale,
            x: objectX,
            y: objectY,
            opacity: objectOpacity,
          }}
          className="pointer-events-none absolute z-30 flex items-center justify-center"
        >
          <div className="relative flex flex-col items-center justify-center">
            <img
              src={userClickImg}
              alt="3D Character"
              className="h-[300px] w-[300px] object-cover"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}