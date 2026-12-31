import React from "react";
import { FiArrowUp } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import useBackToTop from "../hooks/useBackToTop";

const BackToTop = () => {
  const { showButton, backToTop } = useBackToTop(400);

  return (
    <AnimatePresence>
      {showButton && (
        <motion.button
          type="button"
          onClick={backToTop}
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
          transition={{ duration: 0.25 }}
          aria-label="Back to top"
          /* Original positioning before mobile floating contact button moved right:
          className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-orange-600 text-white shadow-lg transition-all duration-300 hover:bg-orange-500 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 md:bottom-8 md:right-8"
          */
          className="fixed bottom-[calc(max(1.25rem,env(safe-area-inset-bottom))+6.25rem)] right-3 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-orange-600 text-white shadow-lg transition-all duration-300 hover:bg-orange-500 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 md:bottom-8 md:right-8 md:h-12 md:w-12"
        >
          <FiArrowUp className="text-xl" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;