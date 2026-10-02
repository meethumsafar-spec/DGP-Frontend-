import React, {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion, useMotionValue, useSpring} from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Move,
  Search,
  Share2,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';

import APP_DEV_Img from '../assets/services-drag-img/app-development.jpg';
import SOCIAL_MEDIA_Img from '../assets/services-drag-img/social-media-marketing.jpg';
import SEO_Img from '../assets/services-drag-img/seo.jpg';
import AI_Img from '../assets/services-drag-img/ai.jpg';

const SERVICES_DATA = [
  {
    id: 'app-dev',
    title: 'App Development',
    subtitle: 'Cross-Platform & Native',
    description:
      'We track what works, improve continuously, and scale what drives real business growth.',
    image: APP_DEV_Img,
    rotation: -14,
    offsetY: 10,
    badge: 'Mobile & Web',
    color: '#ff5500',
    icon: Smartphone,
    stats: '+240% Engagement',
  },
  {
    id: 'social-media',
    title: 'Social Media Marketing',
    subtitle: 'Viral Growth Engines',
    description:
      'Get high rankings with multi-channel campaign strategies that skyrocket your online audience engagement.',
    image: SOCIAL_MEDIA_Img,
    rotation: -4,
    offsetY: -15,
    badge: 'Viral Reach',
    color: '#ff6600',
    icon: Share2,
    stats: '5.2M Monthly Views',
  },
  {
    id: 'seo',
    title: 'SEO & Search',
    subtitle: 'Organic Dominance',
    description:
      'Get top rankings with multi-team collaboration tools that will help you optimize on-page & off-page SEO.',
    image: SEO_Img,
    rotation: 12,
    offsetY: 20,
    badge: '#1 Rank',
    color: '#ff3300',
    icon: Search,
    stats: '4.8x Organic ROI',
  },
  {
    id: 'ai-solutions',
    title: 'AI & Automation',
    subtitle: 'Smart Operations',
    description:
      'Autonomous content engines and predictive ML models built to streamline client acquisition.',
    image: AI_Img,
    rotation: 16,
    offsetY: 35,
    badge: 'Next Gen',
    color: '#ff7700',
    icon: Sparkles,
    stats: '10x Efficiency',
  },
];

const containerVariants = {
  hidden: {opacity: 0},
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.215, 0.61, 0.355, 1],
    },
  },
};

const titleText = 'PORTFOLIO';

const letterVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: i => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.06,
      duration: 0.4,
    },
  }),
};

const PhysicsCard = ({
  service,
  index,
  isDark,
  onSelect,
  activeCardId,
  setActiveCardId,
  isMobile = false,
  onSwipe,
}) => {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = {
    damping: 18,
    stiffness: 220,
    mass: 0.8,
  };

  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const Icon = service.icon;

  const handleDragStart = () => {
    setIsDragging(true);
    setActiveCardId(service.id);
  };

  const handleDragEnd = (_, info) => {
    setIsDragging(false);

    if (isMobile) {
      if (info.offset.x < -70) {
        onSwipe(1);
        return;
      }

      if (info.offset.x > 70) {
        onSwipe(-1);
        return;
      }

      return;
    }

    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      style={{
        x: isMobile ? undefined : springX,
        y: isMobile ? undefined : springY,
        rotate: isMobile ? 0 : service.rotation,
        zIndex: isDragging ? 50 : isHovered ? 40 : 10 + index,
      }}
      drag={isMobile ? 'x' : true}
      dragConstraints={
        isMobile
          ? {left: 0, right: 0}
          : {left: 0, right: 0, top: 0, bottom: 0}
      }
      dragElastic={isMobile ? 0.35 : 0.85}
      dragTransition={{
        bounceStiffness: 300,
        bounceDamping: 20,
      }}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={() => !isDragging && onSelect(service)}
      className={`relative select-none flex-shrink-0 rounded-[32px] p-2 sm:p-3 transition-shadow duration-300 group ${
        isMobile
          ? 'w-full max-w-[330px] h-[440px] cursor-grab active:cursor-grabbing'
          : 'w-[270px] sm:w-[310px] md:w-[330px] h-[380px] sm:h-[420px] cursor-grab active:cursor-grabbing'
      }`}
    >
      <div
        className={`relative w-full h-full rounded-[26px] overflow-hidden flex flex-col justify-between border transition-all duration-300 shadow-2xl ${
          isDark
            ? 'bg-[#0a0d18] border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.8)]'
            : 'bg-white border-slate-200/90 shadow-[0_20px_50px_rgba(255,85,0,0.12)]'
        } ${
          isHovered || isDragging
            ? 'border-[#ff5500] shadow-[0_0_35px_rgba(255,85,0,0.45)]'
            : ''
        }`}
      >
        <div className="absolute inset-0 z-0">
          <img
            src={service.image}
            alt={service.title}
            draggable={false}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 pointer-events-none"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90" />
        </div>

        <div className="relative z-10 p-4 flex items-center justify-between">
          <div className="px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold tracking-widest uppercase flex items-center space-x-1.5 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-[#ff5500] animate-pulse" />
            <span>{service.badge}</span>
          </div>

          <div className="w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center shadow-lg transition-transform group-hover:rotate-12">
            <Icon className="w-5 h-5 text-[#ff7700]" />
          </div>
        </div>

        {!isMobile && (
          <div
            className={`absolute inset-0 z-10 flex items-center justify-center pointer-events-none transition-opacity duration-300 ${
              isHovered || isDragging ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="px-4 py-2 rounded-full bg-black/80 backdrop-blur-md border border-[#ff5500]/50 text-white text-xs font-black tracking-wider flex items-center space-x-2 shadow-2xl scale-90 group-hover:scale-100 transition-transform">
              <Move className="w-4 h-4 text-[#ff5500] animate-bounce" />
              <span>DRAG & THROW ME</span>
            </div>
          </div>
        )}

        <div className="relative z-10 p-5 pt-8 text-white flex flex-col justify-end">
          <p className="text-xs sm:text-sm font-medium leading-relaxed text-gray-200 line-clamp-3 mb-3 text-center sm:text-left drop-shadow">
            "{service.description}"
          </p>

          <div className="flex items-end justify-between border-t border-white/20 pt-3">
            <div>
              <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white leading-none group-hover:text-[#ff7700] transition-colors">
                {service.title}
              </h3>

              <span className="text-[10px] font-semibold text-gray-400 tracking-wider uppercase mt-1 block">
                {service.subtitle}
              </span>
            </div>

            <div className="w-8 h-8 rounded-full bg-[#ff5500] text-black flex items-center justify-center font-bold opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
              <ChevronRight className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function ServicesSection() {
  const [isDark, setIsDark] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [activeCardId, setActiveCardId] = useState(SERVICES_DATA[0].id);
  const [resetKey, setResetKey] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [isMobilePaused, setIsMobilePaused] = useState(false);

  const autoplayRef = useRef(null);

  const handleReset = () => {
    setResetKey(prev => prev + 1);
  };

  const handleMobileSwipe = direction => {
    setMobileIndex(prev => {
      const nextIndex = prev + direction;

      if (nextIndex < 0) {
        return SERVICES_DATA.length - 1;
      }

      if (nextIndex >= SERVICES_DATA.length) {
        return 0;
      }

      return nextIndex;
    });
  };

  const handleMobileDotClick = index => {
    setMobileIndex(index);
    setActiveCardId(SERVICES_DATA[index].id);
  };

  const startAutoplay = () => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
    }

    autoplayRef.current = setInterval(() => {
      if (!isMobilePaused) {
        setMobileIndex(prev => (prev + 1) % SERVICES_DATA.length);
      }
    }, 4000);
  };

  useEffect(() => {
    startAutoplay();

    return () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
      }
    };
  }, [isMobilePaused]);

  useEffect(() => {
    setActiveCardId(SERVICES_DATA[mobileIndex].id);
  }, [mobileIndex]);

  return (
    <div
      className={`relative w-full min-h-screen font-sans transition-colors duration-500 overflow-hidden flex flex-col justify-between selection:bg-[#ff5500] selection:text-white ${
        isDark ? 'bg-[#040814] text-white' : 'bg-[#f4f6fc] text-slate-900'
      }`}
    >
      <div
        className={`pointer-events-none absolute inset-0 ${
          isDark
            ? 'bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px] opacity-10'
            : 'bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.04]'
        }`}
      />

      <main className="relative z-20 my-2 w-full max-w-7xl mx-auto px-4 pt-2 pb-4 flex flex-col items-center justify-center">
        <div className="relative w-full text-center pointer-events-none select-none z-10 mb-8 sm:-mb-24 md:-mb-28">
          <motion.h1
            aria-label={titleText}
            initial="hidden"
            whileInView="visible"
            viewport={{once: false, amount: 0.5}}
            className="inline-flex flex-wrap justify-center text-[18vw] sm:text-[16vw] md:text-[14vw] font-black tracking-tighter uppercase leading-none drop-shadow-2xl"
          >
            {titleText.split('').map((char, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterVariants}
                style={{
                  background:
                    'linear-gradient(180deg, #ff5500 0%, #ff8800 60%, rgba(255,85,0,0.85) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>
        </div>

        <div
          key={resetKey}
          className="relative z-10 mt-8 sm:mt-8 w-full flex items-center justify-center min-h-[460px] sm:min-h-[500px]"
        >
          {/* Desktop */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{once: false, amount: 0.2}}
            className="hidden sm:flex items-center justify-center gap-0 sm:-space-x-16 md:-space-x-20 px-4 max-w-6xl pt-4"
          >
            {SERVICES_DATA.map((service, index) => (
              <PhysicsCard
                key={service.id}
                service={service}
                index={index}
                isDark={isDark}
                activeCardId={activeCardId}
                setActiveCardId={setActiveCardId}
                onSelect={setSelectedService}
                isMobile={false}
              />
            ))}
          </motion.div>

          {/* Mobile */}
          <div
            className="sm:hidden w-full flex flex-col items-center"
            onTouchStart={() => setIsMobilePaused(true)}
            onTouchEnd={() => {
              setIsMobilePaused(false);
            }}
            onMouseEnter={() => setIsMobilePaused(true)}
            onMouseLeave={() => setIsMobilePaused(false)}
          >
            <div className="relative w-full flex items-center justify-center px-2">
              {/* Left Arrow */}
              <button
                type="button"
                aria-label="Previous service"
                onClick={event => {
                  event.stopPropagation();
                  setIsMobilePaused(true);
                  handleMobileSwipe(-1);
                }}
                className="absolute left-1 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white flex items-center justify-center shadow-xl active:scale-90 transition-transform"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={SERVICES_DATA[mobileIndex].id}
                  initial={{opacity: 0, x: 80}}
                  animate={{opacity: 1, x: 0}}
                  exit={{opacity: 0, x: -80}}
                  transition={{
                    duration: 0.3,
                    ease: 'easeOut',
                  }}
                  className="w-full flex justify-center"
                >
                  <PhysicsCard
                    service={SERVICES_DATA[mobileIndex]}
                    index={0}
                    isDark={isDark}
                    activeCardId={activeCardId}
                    setActiveCardId={setActiveCardId}
                    onSelect={setSelectedService}
                    isMobile
                    onSwipe={direction => {
                      setIsMobilePaused(true);
                      handleMobileSwipe(direction);
                    }}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Right Arrow */}
              <button
                type="button"
                aria-label="Next service"
                onClick={event => {
                  event.stopPropagation();
                  setIsMobilePaused(true);
                  handleMobileSwipe(1);
                }}
                className="absolute right-1 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white flex items-center justify-center shadow-xl active:scale-90 transition-transform"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Dots */}
            <div className="flex items-center justify-center gap-2 mt-5">
              {SERVICES_DATA.map((service, index) => (
                <button
                  key={service.id}
                  type="button"
                  aria-label={`Show ${service.title}`}
                  onClick={() => {
                    setIsMobilePaused(true);
                    handleMobileDotClick(index);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === mobileIndex
                      ? 'w-7 bg-[#ff5500]'
                      : 'w-2 bg-slate-400/40'
                  }`}
                />
              ))}
            </div>

            <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-slate-400">
              Swipe to explore
            </p>
          </div>
        </div>
      </main>

      {/* Service Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
          >
            <motion.div
              initial={{scale: 0.9, y: 30}}
              animate={{scale: 1, y: 0}}
              exit={{scale: 0.9, y: 30}}
              onClick={event => event.stopPropagation()}
              className={`relative w-full max-w-lg rounded-3xl p-6 sm:p-8 border shadow-2xl ${
                isDark
                  ? 'bg-[#0b1021] border-white/20 text-white'
                  : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#ff5500] text-white flex items-center justify-center font-bold shadow-lg">
                  {React.createElement(selectedService.icon, {
                    className: 'w-6 h-6',
                  })}
                </div>

                <div>
                  <span className="text-xs font-black uppercase text-[#ff5500] tracking-wider">
                    {selectedService.badge}
                  </span>

                  <h3 className="text-2xl font-black">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <div className="w-full h-48 rounded-2xl overflow-hidden mb-6 relative">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-white">
                  <span className="text-xs font-bold bg-black/60 px-3 py-1 rounded-full backdrop-blur-md">
                    {selectedService.stats}
                  </span>
                </div>
              </div>

              <p
                className={`text-sm leading-relaxed mb-6 ${
                  isDark ? 'text-gray-300' : 'text-gray-600'
                }`}
              >
                {selectedService.description} Our specialized team designs
                tailored execution roadmaps to maximize ROI and elevate your
                brand presence in competitive markets.
              </p>

              <div className="flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-5 py-2.5 rounded-full border border-gray-500/30 text-xs font-bold hover:bg-gray-500/10 transition-all"
                >
                  Close
                </button>

                <button
                  type="button"
                  className="px-6 py-2.5 rounded-full bg-[#ff5500] hover:bg-[#e04b00] text-white text-xs font-black uppercase tracking-wider transition-all shadow-lg shadow-[#ff5500]/30 active:scale-95"
                >
                  Get Started
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}