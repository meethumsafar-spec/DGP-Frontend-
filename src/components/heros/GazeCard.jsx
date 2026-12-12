// src/components/hero/GazeCard.jsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GazeCard = ({ zoneData }) => {
  if (!zoneData || !zoneData.card) return null;

  const { card } = zoneData;

  const getInitialPosition = () => {
    switch (card.position) {
      case 'left': return { x: -40, opacity: 0, scale: 0.9 };
      case 'right': return { x: 40, opacity: 0, scale: 0.9 };
      case 'top-left': return { y: -40, opacity: 0, scale: 0.9 };
      case 'top-right': return { y: -40, opacity: 0, scale: 0.9 };
      default: return { y: 20, opacity: 0, scale: 0.9 };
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
        className={`absolute p-6 rounded-2xl bg-white border border-gray-200 shadow-xl w-[280px] z-20 pointer-events-auto ${card.classes}`}
      >
        <div className={`w-12 h-1.5 mb-4 rounded-full ${card.color}`} />
        <h3 className="text-xl font-bold text-gray-900 mb-2">{card.title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{card.text}</p>
      </motion.div>
    </AnimatePresence>
  );
};

export default GazeCard;