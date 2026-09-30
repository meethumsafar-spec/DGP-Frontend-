import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Video_2 from '../../assets/videos/video-3.mp4';
import LineButton from '../LineButton';

function HeroSection_2() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.playsInline = true;
    video.loop = true;
    video.play().catch(() => {});
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#e5e7eb] text-black font-sans select-none flex flex-col justify-end">
      
      {/* Background Video Layer */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover opacity-100"
        >
          <source src={Video_2} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Foreground Content Area */}
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pb-8 sm:pb-12 flex flex-col gap-4">
        <LineButton />
      </div>

    </div>
  );
}

export default HeroSection_2;