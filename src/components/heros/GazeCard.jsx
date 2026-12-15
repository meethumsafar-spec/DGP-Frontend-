// src/components/hero/GazeCard.jsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GazeCard = ({ zoneData }) => {
  if (!zoneData || !zoneData.card) return null;

  const { card } = zoneData;

  const getInitialPosition = () => {
    switch (card.position) {
      case 'left':
        return { x: -40, opacity: 0, scale: 0.9 };
      case 'right':
        return { x: 40, opacity: 0, scale: 0.9 };
      case 'top-left':
        return { y: -40, opacity: 0, scale: 0.9 };
      case 'top-right':
        return { y: -40, opacity: 0, scale: 0.9 };
      default:
        return { y: 20, opacity: 0, scale: 0.9 };
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={card.title}
        initial={getInitialPosition()}
        animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
        transition={{ type: 'spring', stiffness: 100, damping: 15 }}
        className={`
          gaze-card absolute z-20 rounded-2xl border border-gray-200 bg-white
          shadow-xl pointer-events-auto
          w-[260px] p-4
          sm:w-[280px] sm:p-5
          md:w-[280px] md:p-6
          ${card.classes}
          max-md:!left-1/2 max-md:!right-auto max-md:!top-[30%]
          max-md:!w-[min(300px,calc(100vw-2rem))]
          max-md:!-translate-x-1/2 max-md:!translate-y-0
        `}
      >
        <div className={`w-10 h-1.5 mb-3 sm:w-12 sm:mb-4 rounded-full ${card.color}`} />
        <h3 className="mb-1.5 text-base font-bold text-gray-900 sm:text-lg md:text-xl sm:mb-2">
          {card.title}
        </h3>
        <p className="text-xs leading-relaxed text-gray-600 sm:text-sm">
          {card.text}
        </p>
      </motion.div>
    </AnimatePresence>
  );
};

export default GazeCard;