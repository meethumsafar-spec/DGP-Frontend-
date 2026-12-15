// src/components/hero/hero.config.js
export const HERO_CONFIG = {
  centerImage: '/images/character%20front.webp',
  centerVideo: '/Videos/character%20animation.webm',
  threshold: 0.25,

  zones: {
    LEFT: {
      image: '/images/character%20left.webp',
      card: {
        title: 'SEO Service',
        position: 'left',
        color: 'bg-blue-500',
        classes: 'left-[5%] top-1/2 -translate-y-1/2',
      },
    },
    RIGHT: {
      image: '/images/character%20right.webp',
      card: {
        title: 'Design & Development',
        position: 'right',
        color: 'bg-purple-500',
        classes: 'right-[5%] top-1/2 -translate-y-1/2',
      },
    },
    UP_LEFT: {
      image: '/images/character%20upperr%20left.webp',
      card: {
        title: 'Email Marketing',
        position: 'top-left',
        color: 'bg-emerald-500',
        classes: 'left-[15%] top-[15%]',
      },
    },
    UP_RIGHT: {
      image: '/images/character%20upperr%20right.webp',
      card: {
        title: 'Social Media Marketing',
        position: 'top-right',
        color: 'bg-orange-500',
        classes: 'right-[15%] top-[15%]',
      },
    },
  },
};