import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Video_1 from "../../assets/videos/video-2.mp4";
import LineButton, { fadeInUp } from "../LineButton";

const staggerContainer = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

const HeroSection_1 = ({ onEnd, isActive }) => {
  const videoRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load video shortly after component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Control video playback based on active slide
  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    if (isActive && isLoaded) {
      video.currentTime = 0;

      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isActive, isLoaded]);

  return (
    <div
      className="
        relative
        flex
        h-screen
        w-screen
        select-none
        flex-col
        justify-between
        overflow-hidden
        bg-[#e5e7eb]
        font-sans
        text-black
      "
    >
      {/* ================= VIDEO BACKGROUND ================= */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          z-0
          h-full
          w-full
          overflow-hidden
        "
      >
        {isLoaded && (
          <video
            ref={videoRef}
            muted
            playsInline
            preload="auto"
            onEnded={onEnd}
            className="
              h-full
              w-full
              object-cover
              opacity-100

              /* Desktop */
              object-center

              /* Mobile video position */
              max-md:object-[65%_22%]
            "
          >
            <source src={Video_1} type="video/mp4" />

            Your browser does not support the video tag.
          </video>
        )}
      </div>

      {/* ================= CONTENT ================= */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="
          relative
          z-20
          mx-auto
          mt-auto
          w-full
          max-w-7xl
          px-6
          pb-12
          md:px-12
          md:pb-16
        "
      >
        {/* Heading + Description */}
        <div className="mb-6 w-full text-left">
          <motion.span
            variants={fadeInUp}
            className="
              mb-1
              block
              text-5xl
              font-black
              leading-none
              tracking-tight
              text-black
              sm:text-6xl
              md:text-7xl
              lg:text-[76px]
            "
          >
            Digital Marketing
          </motion.span>

          <div
            className="
              flex
              flex-col
              gap-4
              pt-2
              md:flex-row
              md:items-baseline
              md:gap-8
            "
          >
            <motion.span
              variants={fadeInUp}
              className="
                text-5xl
                font-black
                leading-none
                tracking-tight
                text-black
                sm:text-6xl
                md:text-7xl
                lg:text-[76px]
              "
            >
              Agency
            </motion.span>

            <motion.p
              variants={fadeInUp}
              className="
                max-w-md
                text-xs
                font-bold
                leading-relaxed
                tracking-tight
                text-black
                md:text-[13px]
              "
            >
              Transform your online presence with a Digital Growth Partner!
              We use new ways to enhance your brand through our professional
              Web Design & Development Service, engage your audience, and
              achieve measurable outcomes. Let&apos;s start your journey to
              digital success!
            </motion.p>
          </div>
        </div>

        {/* CTA */}
        <LineButton />
      </motion.div>
    </div>
  );
};

export default HeroSection_1;