import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Video_2 from "../../assets/videos/video-3.mp4";
import LineButton from "../LineButton";

const HeroSection_2 = ({ onEnd, isActive }) => {
  const videoRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Lazy load video shortly after component mounts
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
        dgp-responsive-hero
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
              object-top
              opacity-100

              /* Mobile video position */
              max-md:object-[85%_10%]
            "
          >
            <source src={Video_2} type="video/mp4" />

            Your browser does not support the video tag.
          </video>
        )}
      </div>

      {/* ================= CONTENT ================= */}
      <div
        className="
          relative
          z-20
          mx-auto
          flex
          h-full
          w-full
          max-w-[1600px]
          flex-col
          justify-between
          px-6
          py-6
          sm:px-10
          sm:py-8
          lg:px-16
        "
      >
        {/* ================= HEADING ================= */}
        <div
          className="
            my-auto
            flex
            max-w-3xl
            flex-col
            items-start
            gap-3
            pt-4
          "
        >
          <motion.h1
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="
              text-4xl
              font-extrabold
              leading-[1.05]
              tracking-tight
              text-[#ff5722]
              drop-shadow-sm
              sm:text-6xl
              lg:text-[68px]
            "
          >
            Your Brand Deserves <br />
            More Growth.
          </motion.h1>

          {/* ================= DESCRIPTION ================= */}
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
              duration: 0.8,
              delay: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="
              pt-2
              text-base
              font-semibold
              tracking-wide
              text-neutral-900
              sm:text-lg
            "
          >
            Let&apos;s turn visibility into measurable growth.
          </motion.p>
        </div>

        {/* ================= CTA ================= */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            delay: 0.4,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="
            flex
            w-full
            items-center
            pb-2
          "
        >
          <LineButton />
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection_2;
