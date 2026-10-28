import React, { useRef, useState } from "react";
import { motion, useScroll, AnimatePresence, useInView } from "framer-motion";
import {
  ArrowRight,
  TrendingUp,
  ArrowUpRight,
  Sparkles,
  Send,
  Mail,
  User,
  ShieldCheck,
  X,
  Zap,
  Check,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

// Import Swiper React components & modules
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const serviceCards = [
  {
    id: 1,
    title: "Search Engine Optimization",
    category: "SEO & Growth",
    image: "https://images.unsplash.com/photo-1571721795195-a2ca2d3370a9?auto=format&fit=crop&w=800&q=80",
    stats: "+210% Traffic",
    description: "Dominating search rankings with data-driven technical SEO, intent keyword targeting, and high-authority link scaling.",
    features: ["Technical Audit & Core Web Vitals", "Keyword & Intent Architecture", "Authority Link Acquisition"]
  },
  {
    id: 2,
    title: "Social Media Campaigns",
    category: "SMM Strategy",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=80",
    stats: "3.4M Reach",
    description: "High-virality content creation and paid social acquisition built for multi-channel community growth.",
    features: ["Short-form Video & UGC", "Paid Social Retargeting", "Community Engagement Engine"]
  },
  {
    id: 3,
    title: "Performance Analytics",
    category: "Data & CRO",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    stats: "14.2% Conv. Rate",
    description: "Full-funnel attribution, behavioral heatmapping, and AI predictive customer journey optimization.",
    features: ["Real-time KPI Dashboard", "Server-side Event Tracking", "Multi-touch Attribution"]
  },
  {
    id: 4,
    title: "PPC & Google Ads",
    category: "Paid Advertising",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    stats: "4.8x ROAS",
    description: "Laser-focused search and display bidding engineered for immediate lower-funnel customer conversion.",
    features: ["Smart Bidding Automation", "High-Converting Landing Pages", "Negative Keyword Shielding"]
  },
  {
    id: 5,
    title: "Digital Growth Strategy",
    category: "Brand Scale",
    image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=800&q=80",
    stats: "+180% Engagement",
    description: "Holistic, cross-channel roadmaps aligned directly with revenue retention and market penetration goals.",
    features: ["Competitor Intelligence", "Go-To-Market Execution", "Omnichannel Alignment"]
  },
  {
    id: 6,
    title: "Content Marketing",
    category: "Inbound Marketing",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=800&q=80",
    stats: "85k Subscribers",
    description: "Authoritative storytelling, interactive pillar content, and thought leadership that captures mindshare.",
    features: ["Pillar Content & Guides", "Newsletter Editorial", "SEO Editorial Calendars"]
  },
  {
    id: 7,
    title: "Email Automation Strategy",
    category: "Retention Marketing",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
    stats: "42% Open Rate",
    description: "Behavioral lifecycle sequences, personalized cart recovery, and high-LTV subscriber nurturing.",
    features: ["Klaviyo / Hubspot Automation", "Dynamic Segmentation", "A/B Subject Line Lab"]
  },
  {
    id: 8,
    title: "Influencer Outreach",
    category: "Creator Media",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    stats: "1.2M Impressions",
    description: "End-to-end creator matchmaking, contract management, and performance-driven affiliate partnerships.",
    features: ["Vetted Creator Roster", "Usage Rights Negotiating", "Campaign Tracked ROI"]
  },
  {
    id: 9,
    title: "Brand & Visual Identity",
    category: "Design System",
    image: "https://images.unsplash.com/photo-1542744094-3a3172720177?auto=format&fit=crop&w=800&q=80",
    stats: "98% Brand Lift",
    description: "Elevating digital brand presence with bespoke typography, cohesive design tokens, and motion guidelines.",
    features: ["Logo & Visual Systems", "Design Token Libraries", "Interactive Guidelines"]
  },
  {
    id: 10,
    title: "Video & Motion Ads",
    category: "Creative Studio",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80",
    stats: "5.6M Views",
    description: "3D animation, scroll-stopping micro-interactions, and high-impact visual commercials.",
    features: ["3D Motion Graphics", "TikTok & Reel Hooks", "Ad Creative Iterations"]
  },
  {
    id: 11,
    title: "Conversion Rate Optimization",
    category: "UX Testing",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80",
    stats: "+165% Leads",
    description: "Turning existing traffic into revenue through rigorous A/B testing, UI refinement, and friction removal.",
    features: ["Multivariate A/B Testing", "Checkout Flow Friction Removal", "Heatmap Analysis"]
  },
  {
    id: 12,
    title: "Affiliate & Partner Growth",
    category: "Scale Ecosystem",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    stats: "3.2x Revenue",
    description: "Unlocking network effects through strategic co-marketing, affiliate networks, and B2B alliances.",
    features: ["Affiliate Portal Setup", "Commission Structure Modeling", "Partner Management"]
  }
];

const tickerFeedback = [
  "They understood our vision and delivered beyond expectations.",
  "Enjoyed working with the team. Excellent support throughout.",
  "Our search traffic doubled in less than 90 days!",
  "Highly creative, responsive, and data-driven approach.",
  "The best digital marketing investment we've made this year.",
  "ROAS increased from 1.8x to 4.5x within two quarters!"
];

export default function AngledBannerAndConnectSection({ isDark = false }) {
  const sectionRef = useRef(null);
  const carouselSwiperRef = useRef(null);
  const isVisible = useInView(sectionRef, { once: false, margin: '100px' });
  const [activeCard, setActiveCard] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [searchQuery] = useState("");

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  React.useEffect(() => {
    const autoplay = carouselSwiperRef.current?.autoplay;
    if (!autoplay) return;
    if (isVisible) autoplay.start();
    else autoplay.stop();
  }, [isVisible]);

  const filteredCards = serviceCards.filter(card =>
    card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    card.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div ref={sectionRef} className={`font-sans selection:bg-orange-500 selection:text-white h-auto overflow-x-hidden transition-colors duration-500 ${isDark ? 'bg-[#070503] text-white' : 'bg-white text-black'}`}>

      <style>{`
        @keyframes ticker-marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.333%); }
        }
        .animate-ticker {
          display: flex;
          width: max-content;
          animation: ticker-marquee 28s linear infinite;
        }
        .animate-ticker:hover {
          animation-play-state: paused;
        }
        .swiper-pagination-custom {
          display: flex;
          gap: 6px;
          align-items: center;
        }
        .swiper-pagination-custom .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: rgba(255, 255, 255, 0.4);
          border-radius: 9999px;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        .swiper-pagination-custom .swiper-pagination-bullet-active {
          width: 24px;
          background: #FF5100;
          box-shadow: 0 0 10px rgba(255, 81, 0, 0.8);
        }
      `}</style>

      {/* Ticker Feedback Bar */}
      <div className={`relative z-50 border-y py-0 overflow-hidden backdrop-blur-md shadow-lg transition-colors duration-500 ${isDark ? 'bg-zinc-900/90 border-zinc-800/80' : 'bg-neutral-100/90 border-neutral-200'}`}>
        <div className="animate-ticker" style={{ animationPlayState: isVisible ? 'running' : 'paused' }}>
          {[...Array(3)].map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center py-2 gap-8 shrink-0 pr-8">
              {tickerFeedback.map((text, idx) => (
                <div key={idx} className={`flex items-center gap-3 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${isDark ? 'text-zinc-300 hover:text-orange-400' : 'text-neutral-700 hover:text-[#FF5100]'}`}>
                  <span style={{ animationPlayState: isVisible ? 'running' : 'paused' }} className="h-2 w-2 rounded-full bg-[#FF5100] animate-pulse shadow-[0_0_8px_rgba(255,81,0,0.8)]" />
                  <span>&quot;{text}&quot;</span>
                  <span className={`font-bold ml-4 ${isDark ? 'text-zinc-600' : 'text-neutral-300'}`}>•</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* CAROUSEL SECTION */}
      {/* Massive vertical padding (pt-44 / pb-44) ensures adjacent sections never overlap or clip the rotated banner */}
      <section ref={sectionRef} className={`relative pt-44 sm:pt-8 pb-8 sm:pb-8 overflow-visible isolate ${isDark ? 'bg-[#070503]' : 'bg-white'}`}>
        <div className="relative flex flex-col justify-center items-center overflow-visible">

          {/* Ambient Glow Background Accent */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            <div style={{ animationPlayState: isVisible ? 'running' : 'paused' }} className={`w-[890px] h-[300px] rounded-full blur-[150px] transform -rotate-12 animate-pulse ${isDark ? 'bg-gradient-to-r from-orange-600/20 to-amber-500/10' : 'bg-gradient-to-r from-orange-500/10 to-amber-400/5'}`} />
          </div>

          {/* CENTERING WRAPPER WITH OVERFLOW VISIBLE */}
          <div className="relative w-full overflow-visible flex justify-center items-center my-6">
            
            {/* ANGLED BANNER TILT CONTAINER */}
            <div 
              className="relative z-50 shrink-0 w-[160vw] sm:w-[130vw] bg-gradient-to-r from-[#FF4500] via-[#FF5100] to-[#E63900] py-12 sm:py-16 shadow-[0_25px_60px_rgba(255,81,0,0.4)] border-y-4 border-orange-400/60"
              style={{ 
                transform: `rotate(${typeof window !== 'undefined' && window.innerWidth < 640 ? '-3deg' : '-5deg'})`,
                overflow: 'visible'
              }}
            >
              <div className="absolute top-2 left-0 right-0 h-[1px] bg-orange-200/40 pointer-events-none" />
              <div className="absolute bottom-2 left-0 right-0 h-[1px] bg-orange-200/40 pointer-events-none" />

              <Swiper
                modules={[Autoplay, Navigation, Pagination]}
                spaceBetween={24}
                slidesPerView="auto"
                centeredSlides={false}
                loop={true}
                speed={900}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                navigation={{
                  prevEl: prevRef.current,
                  nextEl: nextRef.current,
                }}
                pagination={{
                  el: ".swiper-pagination-custom",
                  clickable: true,
                }}
                onInit={(swiper) => {
                  carouselSwiperRef.current = swiper;
                  swiper.params.navigation.prevEl = prevRef.current;
                  swiper.params.navigation.nextEl = nextRef.current;
                  swiper.navigation.init();
                  swiper.navigation.update();
                  if (!isVisible) swiper.autoplay.stop();
                }}
                className="px-16 sm:px-28 !py-2"
              >
                {filteredCards.map((card) => {
                  const isHovered = activeCard === card.id;
                  return (
                    <SwiperSlide key={card.id} className="!w-[270px] sm:!w-[320px]">
                      <motion.div
                        onMouseEnter={() => setActiveCard(card.id)}
                        onMouseLeave={() => setActiveCard(null)}
                        onClick={() => setSelectedCard(card)}
                        whileHover={{ y: -10, scale: 1.02 }}
                        className="relative shrink-0 w-[270px] sm:w-[320px] h-[360px] sm:h-[400px] rounded-[28px] overflow-hidden bg-zinc-900 border border-white/20 shadow-2xl group cursor-pointer transition-all duration-300"
                      >
                        <img
                          src={card.image}
                          alt={card.title}
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-85"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />

                        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                          <span className="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-black/60 backdrop-blur-md border border-white/20 text-orange-300">
                            {card.category}
                          </span>
                          <span className="p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white group-hover:bg-[#FF5100] transition-colors">
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </div>

                        <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 z-10 flex flex-col justify-end">
                          <div className="mb-2 flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-orange-400" />
                            <span className="text-xs font-bold text-orange-400 uppercase tracking-wide">
                              {card.stats}
                            </span>
                          </div>

                          <h3 className="text-xl sm:text-2xl font-black text-white leading-tight mb-2 group-hover:text-orange-300 transition-colors">
                            {card.title}
                          </h3>

                          <p className="text-xs text-zinc-300 line-clamp-2 font-medium mb-4 opacity-90">
                            {card.description}
                          </p>

                          <div className="flex items-center gap-2 text-xs font-extrabold text-orange-400 group-hover:translate-x-1.5 transition-transform">
                            <span>Explore Strategy</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </div>
                        </div>

                        {isHovered && (
                          <motion.div
                            layoutId="cardGlow"
                            className="absolute inset-0 border-2 border-orange-400 rounded-[28px] pointer-events-none shadow-[inset_0_0_20px_rgba(255,81,0,0.5)]"
                          />
                        )}
                      </motion.div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>
          </div>

          {/* GLASS-EFFECT PAGINATION INDICATORS */}
          <div className="relative z-50 w-full max-w-7xl mx-auto px-6 flex justify-end mt-8">
            <div className="flex items-center gap-2 bg-black/40 backdrop-blur-xl px-5 py-3 rounded-full border border-white/20 shadow-2xl">
              <div className="swiper-pagination-custom" />
            </div>
          </div>
        </div>
      </section>

      {/* MODAL PREVIEW */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCard(null)}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg bg-zinc-900 border border-zinc-700/80 rounded-[32px] overflow-hidden shadow-2xl p-6 sm:p-8 text-white"
            >
              <button
                onClick={() => setSelectedCard(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-48 -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 overflow-hidden">
                <img src={selectedCard.image} alt={selectedCard.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-transparent" />
                <div className="absolute bottom-4 left-6">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FF5100] text-white uppercase tracking-wider">
                    {selectedCard.category}
                  </span>
                </div>
              </div>

              <h3 className="text-2xl font-black text-white mb-2">{selectedCard.title}</h3>
              <p className="text-sm text-zinc-300 leading-relaxed mb-6">{selectedCard.description}</p>

              <div className="mb-6 bg-zinc-950/80 p-4 rounded-2xl border border-zinc-800">
                <div className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3">Key Deliverables</div>
                <div className="space-y-2">
                  {selectedCard.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs text-zinc-200 font-medium">
                      <Check className="w-4 h-4 text-orange-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-[10px] uppercase text-zinc-500 font-bold">Average Growth Lift</div>
                  <div className="text-lg font-black text-orange-400">{selectedCard.stats}</div>
                </div>
                <button
                  onClick={() => {
                    setSelectedCard(null);
                    document.getElementById('subscribe-form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-[#FF5100] to-amber-500 text-white font-extrabold text-sm hover:brightness-110 shadow-lg shadow-orange-500/20 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>Book Strategy Call</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
