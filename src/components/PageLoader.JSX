import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

/* ------------------------------------------------------------------ */
/*  PageLoader - minimal fallback: a single glowing, pulsing logo.     */
/*   - NO full-screen overlay / fixed container                        */
/*   - just the animated logo rendered inline in normal flow           */
/*   - waits 120 ms before showing, so fast loads never flash          */
/*  Needs /public/logo-dark.png                                        */
/* ------------------------------------------------------------------ */

const ORANGE = "#f26d27";

const PageLoader = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setVisible(true), 120);
    return () => clearTimeout(id);
  }, []);

  // While hidden, reserve a little space so the layout doesn't jump
  // when the logo appears. No full-screen wrapper here.
  if (!visible) return <div style={{ minHeight: "1px" }} />;

  // INTENT: only the animated logo is rendered — no full-screen
  // overlay, no fixed positioning, no centering wrapper. It sits
  // inline wherever this component is placed by its parent.
  return (
    <motion.img
      src="/logo-dark.png"
      alt=""
      draggable={false}
      style={{
        width: "clamp(64px, 14vw, 88px)",
        height: "auto",
        objectFit: "contain",
        filter: `drop-shadow(0 0 12px ${ORANGE})`,
      }}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{
        opacity: [0.7, 1, 0.7],
        scale: [1, 1.08, 1],
      }}
      transition={{
        duration: 1.4,
        ease: "easeInOut",
        repeat: Infinity,
      }}
    />
  );
};

export default PageLoader;