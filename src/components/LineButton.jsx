import React from 'react'
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export const fadeInUp = {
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

function LineButton({
    buttonText = "Connect with us",
}) {

  const navigation = useNavigate();

  return (
    <>
    {/* CONNECTED ORANGE BUTTON & LINE */}
        <motion.div 
          variants={fadeInUp}
          className="relative flex items-center w-full pt-2"
        >
          {/* Left Orange Anchor Dot */}
          <motion.span 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 300 }}
            className="w-2.5 h-2.5 rounded-full bg-[#ff5c00] shrink-0 mr-1.5 z-10" 
          />
          
          {/* Connect with Us Pill Button */}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigation('/contact-us')}
            className="relative z-10 bg-[#ff5c00] hover:bg-[#e05200] text-white font-semibold text-xs px-6 py-2 rounded-xl shadow-md whitespace-nowrap transition-colors"
          >
            {buttonText}
          </motion.button>
    
          {/* 50% Width Animated Orange Connecting Line Container */}
          <div className="w-1/2 ml-2">
            <motion.div 
              variants={lineExpand}
              className="h-[2px] bg-[#ff5c00] w-full z-0 origin-left" 
            />
          </div>
        </motion.div>
    </>
  )
}

export default LineButton