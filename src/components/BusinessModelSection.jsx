
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import BusinessModelVideo from "../assets/business-model.mp4";
import LineButton from "./LineButton";

const BusinessModelSection = () => {
  const videoRef = useRef(null);
  const [isVideoReady, setIsVideoReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const section = video?.closest("section");
    if (!video || !section) return;

    video.muted = true;
    video.playsInline = true;
    video.loop = true;

    const handleVideoReady = () => setIsVideoReady(true);
    const handleVideoError = () => setIsVideoReady(false);

    const preloadObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (video.preload === "none") {
          video.preload = "auto";
          video.load();
        }
      }
    }, { rootMargin: "1800px 0px" });

    const playbackObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }, { threshold: 0.1 });

    video.addEventListener("loadeddata", handleVideoReady);
    video.addEventListener("error", handleVideoError);
    preloadObserver.observe(section);
    playbackObserver.observe(section);

    return () => {
      preloadObserver.disconnect();
      playbackObserver.disconnect();
      video.removeEventListener("loadeddata", handleVideoReady);
      video.removeEventListener("error", handleVideoError);
    };
  }, []);

  return (
    <section className="relative flex h-screen min-h-[700px] w-full flex-col justify-end overflow-hidden bg-neutral-950">
      {/* Background fallback */}
      <div
        className="absolute inset-0 z-0 bg-neutral-950"
        aria-hidden="true"
      />

      {/* Background video */}
      <video
        ref={videoRef}
        src={BusinessModelVideo}
        muted
        loop
        playsInline
        preload="none"
        controls={false}
        disablePictureInPicture
        disableRemotePlayback
        aria-label="Business model discussion background"
        className={`absolute inset-0 z-0 h-full w-full object-cover transition-opacity duration-500 ${
          isVideoReady ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Readability overlay */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/75 via-black/25 to-black/30" />

      {/* Bottom content */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-6 pb-8 sm:px-10 sm:pb-12 lg:px-16">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-xs font-semibold tracking-wide text-white drop-shadow-md sm:text-base"
        >
          Let&apos;s start your journey to digital success!
        </motion.p>

        <LineButton buttonText="Let's Grow Your Business" />
      </div>
    </section>
  );
};

export default BusinessModelSection;
