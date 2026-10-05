import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

/* ------------------------------------------------------------------ */
/*  PageLoader — light, dynamic loader for every page EXCEPT Home      */
/*   - orange progress bar at the top that keeps creeping forward      */
/*   - small spinning ring with the DGP logo pulsing inside            */
/*   - waits 120 ms before showing, so fast loads never flash          */
/*  Needs /public/logo-dark.png                                         */
/* ------------------------------------------------------------------ */

const ORANGE = "#f26d27";
const ORANGE_L = "#ff8f3f";

const PageLoader = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setVisible(true), 120);
    return () => clearTimeout(id);
  }, []);

  if (!visible) return <div style={{ minHeight: "100vh" }} />;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center"
      style={{ background: "rgba(255,255,255,0.75)", backdropFilter: "blur(4px)" }}
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      {/* top progress bar: moves fast, then slows down, never reaches 100% on its own */}
      <motion.div
        className="fixed left-0 top-0"
        style={{
          height: 3,
          background: `linear-gradient(90deg, ${ORANGE_L}, ${ORANGE})`,
          boxShadow: `0 0 10px ${ORANGE}`,
        }}
        initial={{ width: "0%" }}
        animate={{ width: ["0%", "55%", "80%", "93%"] }}
        transition={{ duration: 7, times: [0, 0.25, 0.6, 1], ease: "easeOut" }}
      />

      {/* spinner + logo */}
      <motion.div
        className="relative"
        style={{ width: "clamp(64px, 14vw, 88px)", height: "clamp(64px, 14vw, 88px)" }}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
          <circle cx="50" cy="50" r="44" fill="none" stroke="#f1d9cc" strokeWidth="4" />
        </svg>
        <motion.svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.1, ease: "linear", repeat: Infinity }}
        >
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke={ORANGE}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="70 207"
          />
        </motion.svg>
        <motion.img
          src="/logo-dark.png"
          alt=""
          draggable={false}
          className="absolute"
          style={{ left: "27%", top: "27%", width: "46%", height: "46%", objectFit: "contain" }}
          animate={{ scale: [1, 1.12, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 1.2, ease: "easeInOut", repeat: Infinity }}
        />
      </motion.div>
    </div>
  );
};

export default PageLoader;