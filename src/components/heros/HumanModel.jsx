// src/components/hero/HumanModel.jsx
/* Original imports before mobile WebM fallback:
import React, { memo, useState } from 'react';
*/
import React, { memo, useEffect, useRef, useState } from 'react';
import { HERO_CONFIG } from './hero.config';

// Detect iOS / iPadOS (all browsers on iOS use WebKit, which lacks VP9 WebM
// alpha transparency and renders transparent backgrounds as solid black).
const detectUnsupportedWebmAlpha = () => {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return (
    /iP(ad|hone|od)/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
};

const HumanModel = memo(({ activeZone }) => {
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef(null);

  /* Previous mobile-width check (disabled the video on Android & DevTools mobile too):
  // Skip WebM video on mobile (<= 767px): iOS Safari / Chrome iOS lack WebM alpha
  // support, rendering the transparent background as a solid black box.
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 767px)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const handleChange = (event) => setIsMobile(event.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);
  */

  const [skipWebmVideo] = useState(() => detectUnsupportedWebmAlpha());

  // Ensure the muted looping video reliably plays when mounted or returning to CENTER
  useEffect(() => {
    if (skipWebmVideo || activeZone !== 'CENTER') return;
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    if (video.readyState >= 2) {
      setVideoReady(true);
    }
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Fallback silently to the static CENTER WebP image if autoplay is blocked
        setVideoReady(false);
      });
    }
  }, [activeZone, skipWebmVideo]);

  // Base media style — height controlled via responsive classes below
  const mediaStyle = {
    position: 'absolute',
    bottom: 0,
    width: 'auto',
    objectFit: 'contain',
    objectPosition: 'bottom',
    mixBlendMode: 'multiply',
  };

  const images = [
    { zone: 'CENTER', src: HERO_CONFIG.centerImage, alt: 'Character facing forward' },
    ...Object.entries(HERO_CONFIG.zones).map(([zone, data]) => ({
      zone,
      src: data.image,
      alt: `Character looking ${zone.toLowerCase().replace('_', ' ')}`,
    })),
  ];

  return (
    <div className="relative flex h-full w-full items-end justify-center pointer-events-none">
      {images.map(({ zone, src, alt }) => {
        /* Original visibility check before mobile fallback:
        const visible =
          zone === 'CENTER'
            ? activeZone === 'CENTER' && !videoReady
            : activeZone === zone;
        */
        /* Previous visibility check using isMobile:
        const visible =
          zone === 'CENTER'
            ? activeZone === 'CENTER' && (isMobile || !videoReady)
            : activeZone === zone;
        */
        const visible =
          zone === 'CENTER'
            ? activeZone === 'CENTER' && (skipWebmVideo || !videoReady)
            : activeZone === zone;

        return (
          <img
            key={zone}
            src={src}
            alt={alt}
            loading="eager"
            decoding="async"
            /* Original className before mobile framing update:
            className="
              hero-character-media absolute bottom-0
              h-[62svh] sm:h-[68svh] md:h-[80svh] lg:h-[88svh]
              max-md:h-[58svh]
            "
            */
            className="
              hero-character-media absolute bottom-0
              h-[62svh] sm:h-[68svh] md:h-[80svh] lg:h-[88svh]
            "
            style={{ ...mediaStyle, opacity: visible ? 1 : 0 }}
          />
        );
      })}

      {/* Original unconditional video element (rendered black box on iOS mobile):
      <video
        src={HERO_CONFIG.centerVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onCanPlay={() => setVideoReady(true)}
        onError={() => setVideoReady(false)}
        className="
          hero-character-media absolute bottom-0
          h-[62svh] sm:h-[68svh] md:h-[80svh] lg:h-[88svh]
          max-md:h-[58svh]
        "
        style={{ ...mediaStyle, opacity: activeZone === 'CENTER' && videoReady ? 1 : 0 }}
        aria-label="Character facing forward animation"
      />
      */}
      {/* Previous video guard (hid video on all <=767px screens, including Android/Chrome):
      {!isMobile && (
        <video
          src={HERO_CONFIG.centerVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoReady(false)}
          className="
            hero-character-media absolute bottom-0 hidden md:block
            md:h-[80svh] lg:h-[88svh]
          "
          style={{ ...mediaStyle, opacity: activeZone === 'CENTER' && videoReady ? 1 : 0 }}
          aria-label="Character facing forward animation"
        />
      )}
      */}
      {!skipWebmVideo && (
        <video
          ref={videoRef}
          src={HERO_CONFIG.centerVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          onPlaying={() => setVideoReady(true)}
          onError={() => setVideoReady(false)}
          className="
            hero-character-media absolute bottom-0
            h-[62svh] sm:h-[68svh] md:h-[80svh] lg:h-[88svh]
          "
          style={{ ...mediaStyle, opacity: activeZone === 'CENTER' && videoReady ? 1 : 0 }}
          aria-label="Character facing forward animation"
        />
      )}
    </div>
  );
});

HumanModel.displayName = 'HumanModel';
export default HumanModel;