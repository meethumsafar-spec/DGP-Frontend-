// src/components/hero/HumanModel.jsx
import React, { memo, useState } from 'react';
import { HERO_CONFIG } from './hero.config';

const HumanModel = memo(({ activeZone }) => {
  const [videoReady, setVideoReady] = useState(false);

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
        const visible =
          zone === 'CENTER'
            ? activeZone === 'CENTER' && !videoReady
            : activeZone === zone;

        return (
          <img
            key={zone}
            src={src}
            alt={alt}
            loading="eager"
            decoding="async"
            className="
              hero-character-media absolute bottom-0
              h-[62svh] sm:h-[68svh] md:h-[80svh] lg:h-[88svh]
              max-md:h-[58svh]
            "
            style={{ ...mediaStyle, opacity: visible ? 1 : 0 }}
          />
        );
      })}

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
    </div>
  );
});

HumanModel.displayName = 'HumanModel';
export default HumanModel;