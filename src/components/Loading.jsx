import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  "INITIALIZING STRATEGY",
  "ANALYZING MARKET TRENDS",
  "DEEP-LEARNING DATA",
  "OPTIMIZING GROWTH PATHS"
];

const Loading = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  // Cycle through business development steps
  useEffect(() => {
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length);
    }, 700);
    return () => clearInterval(stepInterval);
  }, []);

  // Simulate progress fill
  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          if (onComplete) onComplete();
          return 100;
        }
        return prev + 2;
      });
    }, 30);
    return () => clearInterval(progressInterval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#e5e7eb] font-sans select-none overflow-hidden px-4">
      <div className="flex flex-col items-center text-center max-w-lg w-full">
        
        {/* Animated Growth Arrow / Icon Graphic */}
        <motion.div 
          className="relative mb-8 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="absolute -inset-4 rounded-full bg-[#ff5722]/10 blur-xl animate-pulse" />
          <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-white shadow-xl border border-neutral-200">
            <svg 
              className="w-10 h-10 text-[#ff5722]" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth="2.5"
            >
              <motion.path 
                strokeLinecap="round" 
                strokeLinejoin5="round"
                d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />
            </svg>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h2 
          className="text-2xl sm:text-3xl font-black tracking-tight text-neutral-900 mb-3"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          BUILDING YOUR NEXT CHAPTER
        </motion.h2>

        {/* Dynamic Rotating Subtext */}
        <div className="h-6 mb-8 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-xs sm:text-sm font-bold tracking-wider text-neutral-600"
            >
              {steps[currentStep]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Progress Bar Container */}
        <motion.div 
          className="w-full bg-neutral-300/80 h-2 rounded-full overflow-hidden p-0.5 shadow-inner"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.div 
            className="h-full bg-[#ff5722] rounded-full relative"
            style={{ width: `${progress}%` }}
          >
            {/* Shimmer effect inside progress bar */}
            <div className="absolute inset-0 bg-white/20 animate-[pulse_1s_infinite]" />
          </motion.div>
        </motion.div>

        {/* Percentage text */}
        <div className="w-full flex justify-between items-center mt-2 px-1">
          <span className="text-[11px] font-semibold text-neutral-500 uppercase tracking-widest">Growth Engine Active</span>
          <span className="text-xs font-bold text-neutral-800">{progress}%</span>
        </div>

      </div>
    </div>
  );
};

export default Loading;