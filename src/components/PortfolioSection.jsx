import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import Abrasivestocks_Img from "../assets/brands/abrasivestocks-logo.jpg";
import Speedy_Img from "../assets/brands/logo-speedy-line-marking.webp";
import Master_Img from "../assets/brands/master-demo-logo.png";
import Master_Epoxy_Img from "../assets/brands/Masterlogoo2-main-1.png";

import website_abrasivestocks_ss from "../assets/portfolio/abrasivestocks-optimized.webp";
import website_speedy_ss from "../assets/portfolio/speedylinemarking-optimized.webp";
import website_master_ss from "../assets/portfolio/masterdemolition-optimized.webp";
import website_master_epoxy_ss from "../assets/portfolio/masterepoxysydney-optimized.webp";

const portfolioItems = [
  {
    title: "ABRASIVESTOCKS",
    logo: Abrasivestocks_Img,
    url: "https://abrasivestocks.com/",
    full_website_ss: website_abrasivestocks_ss,
  },
  {
    title: "MASTER DEMOLITION",
    logo: Master_Img,
    url: "https://masterdemolition.com.au/",
    full_website_ss: website_master_ss,
  },
  {
    title: "SPEEDY LINE MARKING",
    logo: Speedy_Img,
    url: "https://speedylinemarking.com.au/",
    full_website_ss: website_speedy_ss,
  },
  {
    title: "MASTER EPOXY",
    logo: Master_Epoxy_Img,
    url: "https://masterepoxysydney.com.au/",
    full_website_ss: website_master_epoxy_ss,
  },
];

const SCROLL_SPEED = 300; // px per second
const AUTOPLAY_DELAY = 3500; // ms per card on mobile

// true below 1024px -> Swiper | 1024px and up -> 4 in a row
const useIsMobile = () => {
  const query = "(max-width: 1023px)";
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = () => setIsMobile(mq.matches);
    handler();
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return isMobile;
};

const PortfolioWebViewGrid = () => {
  const sectionRef = useRef(null);
  const swiperRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [realIndex, setRealIndex] = useState(0);
  const isMobile = useIsMobile();

  // Start loading screenshots only when the section approaches the viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "1500px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause autoplay while a screenshot is open, resume when it closes
  const handleExpandChange = (expanded) => {
    const autoplay = swiperRef.current?.autoplay;
    if (!autoplay) return;
    if (expanded) autoplay.stop();
    else autoplay.start();
  };

  return (
    <section
      ref={sectionRef}
      className="w-full min-h-screen bg-white flex flex-col px-3 sm:px-6 md:px-10 py-10 box-border overflow-hidden"
    >
      <div className="w-full text-center shrink-0">
        <h2 className="inline-block text-6xl sm:text-6xl md:text-8xl font-black tracking-wide uppercase bg-gradient-to-r from-orange-600 via-amber-500 to-orange-300 bg-clip-text text-transparent leading-none">
          PORTFOLIO
        </h2>
        <p className="mt-2 text-[10px] sm:text-xs md:text-sm font-bold tracking-widest text-gray-700 uppercase">
          EXPERIENCE DIGITAL GROWTH PARTNER
        </p>
      </div>

      <div className="w-full max-w-7xl mx-auto flex-1 flex flex-col justify-center py-10">
        {isMobile ? (
          /* ---------- MOBILE / TABLET: Swiper autoplay, 1 card at a time ---------- */
          <>
            <Swiper
              modules={[Autoplay]}
              slidesPerView={1}
              spaceBetween={20}
              loop
              speed={700}
              autoplay={{
                delay: AUTOPLAY_DELAY,
                disableOnInteraction: false,
              }}
              onSwiper={(swiper) => (swiperRef.current = swiper)}
              onSlideChange={(swiper) => setRealIndex(swiper.realIndex)}
              className="w-full"
            >
              {portfolioItems.map((item, index) => (
                <SwiperSlide key={`${item.title}-${index}`}>
                  {({ isActive }) => (
                    <PortfolioCard
                      item={item}
                      shouldLoad={inView}
                      tapMode
                      active={isActive}
                      onExpandChange={handleExpandChange}
                    />
                  )}
                </SwiperSlide>
              ))}
            </Swiper>

            {/* ---------- CUSTOM DOTS ---------- */}
            <div className="mt-6 flex items-center justify-center gap-2.5">
              {portfolioItems.map((item, i) => (
                <button
                  key={item.title}
                  type="button"
                  aria-label={`Go to ${item.title}`}
                  aria-current={realIndex === i}
                  onClick={() => swiperRef.current?.slideToLoop(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    realIndex === i
                      ? "w-8 bg-gradient-to-r from-orange-600 to-amber-400"
                      : "w-2.5 bg-gray-300 hover:bg-orange-300"
                  }`}
                />
              ))}
            </div>
          </>
        ) : (
          /* ---------- DESKTOP: all 4 in one row, hover to scroll ---------- */
          <div className="w-full grid grid-cols-4 gap-6 xl:gap-10">
            {portfolioItems.map((item, index) => (
              <PortfolioCard
                key={`${item.title}-${index}`}
                item={item}
                shouldLoad={inView}
              />
            ))}
          </div>
        )}
      </div>

      <div className="w-full flex justify-center shrink-0 pb-1">
        <div className="border border-orange-200 rounded-full bg-white px-5 py-2 text-[10px] sm:text-xs md:text-sm text-gray-700 text-center shadow-sm">
          Thank you for exploring Digital Growth Partner. Let’s build what’s next.
        </div>
      </div>
    </section>
  );
};

const PortfolioCard = ({
  item,
  shouldLoad,
  tapMode = false, // mobile: scroll on tap | desktop: scroll on hover
  active = true,
  onExpandChange,
}) => {
  const screenRef = useRef(null);
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [offset, setOffset] = useState(0);
  const [duration, setDuration] = useState(0.6);
  const [expanded, setExpanded] = useState(false);

  const scrollDown = () => {
    const screen = screenRef.current;
    const img = imgRef.current;
    if (!screen || !img) return;

    const distance = Math.max(img.offsetHeight - screen.offsetHeight, 0);
    setDuration(distance / SCROLL_SPEED || 0.6);
    setOffset(distance);
  };

  const scrollTop = () => {
    setDuration(0.7);
    setOffset(0);
  };

  // Mobile: tap toggles the screenshot scroll
  const handleTap = () => {
    if (!tapMode) return;
    const next = !expanded;
    setExpanded(next);
    next ? scrollDown() : scrollTop();
    onExpandChange?.(next);
  };

  // Mobile: when the slide is no longer active, reset the screenshot
  useEffect(() => {
    if (tapMode && !active && expanded) {
      setExpanded(false);
      scrollTop();
      onExpandChange?.(false);
    }
  }, [active]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <article className="w-full flex flex-col items-center min-w-0">
      {/* Brand logo */}
      <div className="w-[110px] h-[48px] md:w-[130px] md:h-[56px] flex items-center justify-center overflow-hidden">
        <img
          src={item.logo}
          alt={`${item.title} logo`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain"
        />
      </div>

      <h3 className="mt-2 mb-5 text-xs md:text-sm font-bold text-gray-700 text-center uppercase tracking-wide">
        {item.title}
      </h3>

      {/* ---------- PHONE MOCKUP ---------- */}
      <div className="relative w-[240px] sm:w-[260px] lg:w-full lg:max-w-[270px] transition-transform duration-300 lg:hover:-translate-y-2">
        {/* Side buttons */}
        <span className="absolute -left-[3px] top-[90px] h-8 w-[3px] rounded-l bg-gray-700" />
        <span className="absolute -left-[3px] top-[135px] h-14 w-[3px] rounded-l bg-gray-700" />
        <span className="absolute -left-[3px] top-[200px] h-14 w-[3px] rounded-l bg-gray-700" />
        <span className="absolute -right-[3px] top-[150px] h-20 w-[3px] rounded-r bg-gray-700" />

        {/* Bezel */}
        <div className="relative rounded-[2.6rem] bg-gray-900 p-[10px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.45)] ring-1 ring-gray-700">
          {/* Screen */}
          <div
            ref={screenRef}
            onClick={handleTap}
            onMouseEnter={() => !tapMode && scrollDown()}
            onMouseLeave={() => !tapMode && scrollTop()}
            className="relative w-full aspect-[9/19.5] overflow-hidden rounded-[2rem] bg-white"
          >
            {/* Notch / dynamic island */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 z-20 h-[18px] w-[72px] rounded-full bg-black flex items-center justify-end pr-2">
              <span className="h-[6px] w-[6px] rounded-full bg-gray-700" />
            </div>

            {/* Loading skeleton */}
            {!loaded && (
              <div className="absolute inset-0 animate-pulse bg-gray-200" />
            )}

            {/* Mobile screenshot */}
            {shouldLoad && (
              <img
                ref={imgRef}
                src={item.full_website_ss}
                alt={`${item.title} mobile preview`}
                loading="eager"
                decoding="async"
                onLoad={() => setLoaded(true)}
                draggable={false}
                className="absolute top-0 left-0 w-full h-auto block select-none will-change-transform"
                style={{
                  transform: `translateY(-${offset}px)`,
                  transition: `transform ${duration}s ${
                    offset > 0 ? "linear" : "ease-out"
                  }`,
                  opacity: loaded ? 1 : 0,
                }}
              />
            )}

            {/* Tap hint (mobile only) */}
            {tapMode && !expanded && loaded && (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 rounded-full bg-black/70 px-3 py-1 text-[10px] font-semibold text-white pointer-events-none">
                Tap to scroll
              </div>
            )}

            {/* Home indicator */}
            <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 z-20 h-[4px] w-[90px] rounded-full bg-black/60 pointer-events-none" />

            {/* Desktop: click opens the website */}
            {!tapMode && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${item.title}`}
                className="absolute inset-0 z-10"
              />
            )}
          </div>
        </div>
      </div>

      {/* Mobile: separate button to open the website */}
      {tapMode && (
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 rounded-full bg-gradient-to-r from-orange-600 to-amber-500 px-5 py-2 text-xs font-bold uppercase tracking-wide text-white shadow-md"
        >
          Visit website
        </a>
      )}
    </article>
  );
};

export default PortfolioWebViewGrid;
