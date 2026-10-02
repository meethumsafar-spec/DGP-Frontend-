import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Video_3 from '../../assets/videos/video-4.mp4';
import LineButton from '../LineButton';

const HeroSection_3 = ({ onEnd, isActive }) => {
  const videoRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Lazy load video element slightly after component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Manage video playback depending on active slide status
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
    <div className="relative flex h-screen w-screen select-none flex-col justify-between overflow-hidden bg-[#e5e7eb] font-sans text-black">
      <div className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-hidden">
        {isLoaded && (
          <video
            ref={videoRef}
            muted
            playsInline
            preload="auto"
            onEnded={onEnd}
            className="h-full w-full object-cover object-top opacity-100 max-md:object-[65%_10%]"
          >
            <source src={Video_3} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}
      </div>

      <div className="relative z-20 mx-auto flex h-full w-full max-w-[1600px] flex-col justify-between px-6 py-6 sm:px-10 sm:py-8 lg:px-16">
        <div className="my-auto flex max-w-xl flex-col items-start gap-4 pt-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl font-extrabold leading-[1.05] tracking-tight text-[#ff5722] drop-shadow-sm sm:text-6xl lg:text-[72px]"
          >
            Digital <br /> Marketing <br /> Agency
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="max-w-md pt-1 text-sm font-medium leading-relaxed text-neutral-800 sm:text-base"
          >
            Web Design & Development service your brand, engage your audience,
            and achieve measurable outcomes.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-sm font-bold tracking-wide text-neutral-900 sm:text-base"
          >
            Let&apos;s start your journey to digital success!
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.4,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="flex w-full items-center pb-2"
        >
          <LineButton />
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection_3;