import React, { useEffect, useRef, useState } from "react";

/** A keyboard accessible fan carousel for the service cards. */
export default function ServiceCarousel({ children, label = "Service cards" }) {
  const cards = React.Children.toArray(children);
  const [activeIndex, setActiveIndex] = useState(Math.floor(cards.length / 2));
  const [horizontalSpacing, setHorizontalSpacing] = useState(100);
  const stageRef = useRef(null);

  useEffect(() => {
    const updateSpacing = () => {
      const width = stageRef.current?.clientWidth ?? window.innerWidth;
      const viewportWidth = window.innerWidth;
      const cardWidth = viewportWidth <= 600
        ? Math.max(190, Math.min(220, viewportWidth * 0.6))
        : Math.max(260, Math.min(360, viewportWidth * 0.28));
      // Keep all three cards on either side within the carousel stage.
      const maxSpacing = Math.max(0, (width - cardWidth - 24) / 6);
      const preferredSpacing = viewportWidth <= 600 ? width * 0.16 : width * 0.09;
      setHorizontalSpacing(Math.min(preferredSpacing, maxSpacing));
    };

    updateSpacing();
    window.addEventListener("resize", updateSpacing);
    return () => window.removeEventListener("resize", updateSpacing);
  }, []);

  const selectCard = (index) => {
    if (cards.length) setActiveIndex((index + cards.length) % cards.length);
  };

  return (
    <section className="service-carousel" aria-label={label}>
      <style>{`
        .service-carousel {
          --fan-card-width: clamp(220px, 24vw, 300px);
          width: 100%;
          max-width: 1320px;
          margin: 0 auto;
          padding: 12px 0;
          box-sizing: border-box;
          overflow: hidden;
          background: transparent;
        }
        
        .service-carousel__stage {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          height: clamp(320px, 40vw, 480px);
          min-height: 320px;
          overflow: hidden;
          isolation: isolate;
          perspective: 1200px;
        }
        
        .service-carousel__slide {
          position: absolute;
          left: 50%;
          top: 50%;
          width: var(--fan-card-width);
          height: min(72%, 320px);
          min-height: 210px;
          transform-origin: 50% 100%;
          transition: transform 450ms cubic-bezier(.2,.75,.25,1), opacity 350ms ease, filter 350ms ease;
          cursor: pointer;
        }
        
        .service-carousel__slide > * { width: 100%; height: 100%; border-radius: 20px; }
        .service-carousel__slide.is-active { cursor: default; }

        @media (max-width: 600px) {
          .service-carousel { --fan-card-width: clamp(170px, 52vw, 195px); }
          .service-carousel__stage { height: 300px; }
          .service-carousel__slide { height: 68%; min-height: 180px; }
        }
        
        @media (prefers-reduced-motion: reduce) {
          .service-carousel__slide { transition: none; }
        }
      `}</style>

      <div
        className="service-carousel__stage"
        ref={stageRef}
        role="list"
        aria-label={label}
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            selectCard(activeIndex - 1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            selectCard(activeIndex + 1);
          }
        }}
      >
        {cards.map((card, index) => {
          const offset = index - activeIndex;
          const distance = Math.abs(offset);
          const visible = distance <= 3;
          
          // The exact fan math you provided
          const rotation = offset * 8;
          const x = offset * horizontalSpacing;
          const stageHeight = stageRef.current?.clientHeight ?? 400;
          const cardHeight = window.innerWidth <= 600
            ? stageHeight * 0.8
            : Math.min(stageHeight * 0.85, 380);
          const verticalRoom = Math.max(0, (stageHeight - cardHeight) / 2 - 2);
          const y = verticalRoom * (distance / 3) ** 2;
          const scale = Math.max(0.75, 1 - distance * 0.08);
          const zIndex = cards.length - distance;
          const slideContent = React.isValidElement(card.props.children)
            ? React.cloneElement(card.props.children, {
                tabIndex: visible ? undefined : -1,
                onClick: (event) => {
                  card.props.children.props.onClick?.(event);
                  if (index !== activeIndex) {
                    event.preventDefault();
                    selectCard(index);
                  }
                },
              })
            : card.props.children;
          
          return React.cloneElement(card, {
            key: card.key ?? index,
            children: slideContent,
            className: `${card.props.className || ""} service-carousel__slide${index === activeIndex ? " is-active" : ""}`,
            style: {
              ...card.props.style,
              zIndex,
              opacity: visible ? Math.max(0.6, 1 - distance * 0.15) : 0,
              pointerEvents: visible ? "auto" : "none",
              transform: `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${rotation}deg) scale(${scale})`,
              filter: index === activeIndex ? "none" : `brightness(${Math.max(0.7, 1 - distance * 0.15)}) grayscale(0.2)`,
            },
            "aria-hidden": index !== activeIndex,
            "aria-current": index === activeIndex ? "true" : undefined,
          });
        })}
      </div>

    </section>
  );
}
