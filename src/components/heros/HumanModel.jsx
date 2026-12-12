import React, { memo, useState } from 'react';
import { HERO_CONFIG } from './hero.config';

const HumanModel = memo(({ activeZone }) => {
  const [videoReady, setVideoReady] = useState(false);

  // Keep every still and the center video at the same rendered height and fit.
  const mediaStyle = {
    position: 'absolute',
    bottom: 0,
    height: '90vh',
    maxHeight: '90vh',
    maxWidth: '100vw',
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
        const visible = zone === 'CENTER'
          ? activeZone === 'CENTER' && !videoReady
          : activeZone === zone;

        return (
          <img
            key={zone}
            src={src}
            alt={alt}
            loading="eager"
            decoding="async"
            className="absolute bottom-0"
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
        className="absolute bottom-0"
        style={{ ...mediaStyle, opacity: activeZone === 'CENTER' && videoReady ? 1 : 0 }}
        aria-label="Character facing forward animation"
      />
    </div>
  );
});

HumanModel.displayName = 'HumanModel';
export default HumanModel;
