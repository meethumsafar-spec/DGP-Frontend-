import React, { useState } from 'react';
export default function ServiceImageCard({
  title,
  imageSrc,
  bgColor = "rgba(252, 230, 216, 0.4)", // Glass peach
  textColor = "#F25C05",
  tabIndex = 0,
}) {
  // 1. State to track if the mouse is hovering over the card
  const [isHovered, setIsHovered] = useState(false);
  return (
    <>
      {/* Injecting keyframes for the pulsing glow effect */}
      <style>
        {`
          @keyframes pulseGlow {
            0% { box-shadow: 0 8px 32px 0 rgba(242, 92, 5, 0.15), 0 0 15px rgba(242, 92, 5, 0.2), inset 0 0 0 1px rgba(255,255,255,0.3); }
            50% { box-shadow: 0 8px 32px 0 rgba(242, 92, 5, 0.3), 0 0 35px rgba(242, 92, 5, 0.5), inset 0 0 0 1px rgba(255,255,255,0.5); }
            100% { box-shadow: 0 8px 32px 0 rgba(242, 92, 5, 0.15), 0 0 15px rgba(242, 92, 5, 0.2), inset 0 0 0 1px rgba(255,255,255,0.3); }
          }
          @keyframes serviceCardFloat {
            0%, 100% { translate: 0 0; }
            50% { translate: 0 -12px; }
          }
          .service-image-card:focus-visible {
            outline: 3px solid #f25c05;
            outline-offset: 4px;
          }
          @media (prefers-reduced-motion: reduce) {
            .service-image-card { animation: none !important; transition: none !important; }
          }
        `}
      </style>

      <div
        className="service-image-card"
        // 2. Event Listeners for Grab (Enter) and Leave
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        tabIndex={tabIndex}
        aria-label={title}
        
        style={{
          // --- BASE GLASS STYLES ---
          backgroundColor: bgColor,
          backdropFilter: "blur(25px)",
          WebkitBackdropFilter: "blur(25px)",
          border: "1px solid rgba(255, 255, 255, 0.6)",
          borderRadius: "45px",
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          minHeight: "100%",
          maxWidth: "920px",
          boxSizing: "border-box",
          margin: "0 auto",
          position: "relative",
          overflow: "hidden",
          cursor: "pointer",
          
          // --- ANIMATION TRANSITIONS ---
          // This makes the movement smooth instead of snapping instantly
          transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)", 
          
          // --- HOVER STATE (GRAB & TILT) ---
          transform: isHovered ? "scale(1.02) rotateX(2deg) rotateY(2deg)" : "scale(1) rotateX(0) rotateY(0)",
          
          // --- GLOW EFFECT ---
          // If hovered, use the animation, otherwise use the default shadow
          animation: isHovered ? "serviceCardFloat 2.4s ease-in-out infinite, pulseGlow 2s ease-in-out infinite" : "none",
          boxShadow: isHovered ? "" : "0 10px 30px rgba(0,0,0,0.03)",
        }}
      >
        
        {/* --- IMAGE CONTAINER --- */}
        <div style={{
          width: "90%",
          aspectRatio: "16 / 11",
          borderRadius: "35px",
          overflow: "hidden",
          marginBottom: "12px",
          backgroundColor: "transparent",
          border: "1px solid rgba(255,255,255,0.4)",
          
          // Image container slightly scales up on hover for a parallax effect
          transform: isHovered ? "scale(1.04)" : "scale(1)",
          transition: "transform 0.65s cubic-bezier(0.2, 0.8, 0.2, 1)",
        }}>
          <img src={imageSrc} alt={title || "Digital marketing service"} style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            mixBlendMode: "multiply",
          }} />
        </div>

        {/* --- TITLE --- */}
        <h3 style={{
          padding: "0 8px",
          fontFamily: "'Oswald', sans-serif",
          fontSize: "20px",
          fontWeight: "700",
          color: textColor,
          textAlign: "center",
          lineHeight: "1.1",
          margin: "0",
          textTransform: "uppercase",
          letterSpacing: "0px",
          
          // Text glows slightly and moves up on hover
          textShadow: isHovered ? "0px 0px 15px rgba(242, 92, 5, 0.4)" : "none",
          transform: isHovered ? "translateY(-5px)" : "translateY(0)",
          transition: "all 0.4s ease",
        }}>
          <span style={{ whiteSpace: "pre-line" }}>{title}</span>
        </h3>
      </div>
    </>
  );
}
