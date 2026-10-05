import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import BusinessModelVideo from "../assets/business-model.mp4";
import LineButton from "./LineButton";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1.0] } 
  }
};

const lineExpand = {
  hidden: { scaleX: 0, originX: 0 },
  visible: { 
    scaleX: 1,
    transition: { duration: 0.8, ease: "circOut", delay: 0.5 } 
  }
};

const BusinessModelSection = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.playsInline = true;
    video.loop = true;
    video.preload = "auto"; // Ensure the video is preloaded for smoother playback
    video.play().catch(() => {});
  }, []);

  return (
    <section className="relative w-full h-screen min-h-[700px] overflow-hidden bg-neutral-950 flex flex-col justify-end">
      
      {/* Background Video Layer */}
      <video
        ref={videoRef}
        src={BusinessModelVideo}
        muted
        autoPlay
        loop
        playsInline
        preload="auto "
        controls={false}
        disablePictureInPicture
        disableRemotePlayback
        className="absolute inset-0 h-full w-full object-cover z-0"
        aria-label="Business model discussion background"
      />

      {/* Balanced background gradient overlay for optimal readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/30 z-10 pointer-events-none" />

      {/* Bottom Content Area */}
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pb-8 sm:pb-12 flex flex-col gap-4">
        
        {/* Text Group */}
        <div className="flex flex-col items-start gap-2.5">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-xs sm:text-base font-semibold text-white tracking-wide drop-shadow-md"
          >
            Let&apos;s start your journey to digital success!
          </motion.p>
        </div>

        <LineButton buttonText="Let's Grow Your Business" />

      </div>

    </section>
  );
};

export default BusinessModelSection;