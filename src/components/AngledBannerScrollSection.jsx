import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  TrendingUp,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Send,
  Mail,
  User,
  ShieldCheck,
  X,
  Zap,
  Check
} from "lucide-react";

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
  const [activeCard, setActiveCard] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [searchQuery] = useState("");

  // Newsletter Form State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [focusedInput, setFocusedInput] = useState(null);

  // Scroll progress for Angled Track horizontal translate
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-76%"]);

  const filteredCards = serviceCards.filter(card =>
    card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    card.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (fullName.trim() && email.trim()) {
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
        setFullName("");
        setEmail("");
      }, 3500);
    }
  };

  return (
    <div className={`font-sans selection:bg-orange-500 selection:text-white min-h-screen transition-colors duration-500 ${isDark ? 'bg-[#070503] text-white' : 'bg-white text-black'}`}>

      {/* Inline styles for continuous seamless ticker marquee */}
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
      `}</style>

      {/* Ticker Feedback Bar */}
      <div className={`relative z-30 border-y py-3.5 overflow-hidden backdrop-blur-md shadow-lg transition-colors duration-500 ${isDark ? 'bg-zinc-900/90 border-zinc-800/80' : 'bg-neutral-100/90 border-neutral-200'}`}>
        <div className="animate-ticker">
          {[...Array(3)].map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-8 shrink-0 pr-8">
              {tickerFeedback.map((text, idx) => (
                <div key={idx} className={`flex items-center gap-3 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${isDark ? 'text-zinc-300 hover:text-orange-400' : 'text-neutral-700 hover:text-[#FF5100]'}`}>
                  <span className="h-2 w-2 rounded-full bg-[#FF5100] animate-pulse shadow-[0_0_8px_rgba(255,81,0,0.8)]" />
                  <span>&quot;{text}&quot;</span>
                  <span className={`font-bold ml-4 ${isDark ? 'text-zinc-600' : 'text-neutral-300'}`}>•</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* HEADER BAR & CONTROLS */}
      <div className="relative z-20 max-w-7xl mx-auto pt-10 px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF5100]/10 border border-[#FF5100]/20 text-[#FF5100] text-xs font-bold uppercase tracking-wider mb-2">
            <Zap className="w-3.5 h-3.5" /> High-Impact Solutions
          </div>
          <h1 className={`text-2xl sm:text-4xl font-black uppercase tracking-tight ${isDark ? 'text-white' : 'text-neutral-900'}`}>
            Our Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5100] via-[#FF6A13] to-amber-500">Capabilities</span>
          </h1>
        </div>
      </div>

      {/* HORIZONTAL SCROLL PINNED SECTION */}
      <section ref={sectionRef} className={`relative h-[220vh] ${isDark ? 'bg-[#070503]' : 'bg-white'}`}>
        <div className="sticky top-0 flex h-screen w-full flex-col justify-center items-center overflow-hidden">

          {/* Ambient Glow Background Accent */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            <div className={`w-[850px] h-[480px] rounded-full blur-[150px] transform -rotate-12 animate-pulse ${isDark ? 'bg-gradient-to-r from-orange-600/20 to-amber-500/10' : 'bg-gradient-to-r from-orange-500/10 to-amber-400/5'}`} />
            <div className={`absolute inset-0 ${isDark ? 'bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)]' : 'bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)]'} bg-[size:3rem_3rem]`} />
          </div>

          {/* ANGLED BANNER TILT CONTAINER */}
          <div className="relative w-[150vw] -left-[25vw] transform -rotate-[5deg] sm:-rotate-[6deg] bg-gradient-to-r from-[#FF4500] via-[#FF5100] to-[#E63900] py-6 sm:py-8 shadow-[0_25px_60px_rgba(255,81,0,0.35)] border-y-4 border-orange-400/50 z-20">

            {/* Glossy Metallic Accent Lines */}
            <div className="absolute top-2 left-0 right-0 h-[1px] bg-orange-200/40 pointer-events-none" />
            <div className="absolute bottom-2 left-0 right-0 h-[1px] bg-orange-200/40 pointer-events-none" />

            {/* Horizontally Translating Cards Row */}
            <motion.div
              style={{ x }}
              className="flex gap-5 sm:gap-7 px-10 sm:px-20 items-center"
            >
              {filteredCards.map((card) => {
                const isHovered = activeCard === card.id;
                return (
                  <motion.div
                    key={card.id}
                    onMouseEnter={() => setActiveCard(card.id)}
                    onMouseLeave={() => setActiveCard(null)}
                    onClick={() => setSelectedCard(card)}
                    whileHover={{ y: -12, scale: 1.03 }}
                    className="relative shrink-0 w-[270px] sm:w-[320px] h-[380px] sm:h-[420px] rounded-[28px] overflow-hidden bg-zinc-900 border border-white/20 shadow-2xl group cursor-pointer transition-all duration-300"
                  >
                    {/* Background Image with Zoom */}
                    <img
                      src={card.image}
                      alt={card.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-85"
                    />

                    {/* Gradient Dark Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />

                    {/* Category Tag & Badge */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                      <span className="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-black/60 backdrop-blur-md border border-white/20 text-orange-300">
                        {card.category}
                      </span>
                      <span className="p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white group-hover:bg-[#FF5100] transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    {/* Content Section */}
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

                    {/* Active Hover Glow Edge */}
                    {isHovered && (
                      <motion.div
                        layoutId="cardGlow"
                        className="absolute inset-0 border-2 border-orange-400 rounded-[28px] pointer-events-none shadow-[inset_0_0_20px_rgba(255,81,0,0.5)]"
                      />
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          <div className={`mt-8 text-center text-xs sm:text-sm font-semibold tracking-wide flex items-center gap-2 px-4 py-2 rounded-full border shadow-sm ${isDark ? 'bg-black/40 text-zinc-400 border-zinc-800' : 'bg-neutral-100 text-neutral-600 border-neutral-200'}`}>
            <span className="h-2 w-2 rounded-full bg-[#FF5100] animate-ping" />
            <span>Scroll vertically down to traverse all capabilities & subscribe</span>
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
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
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

      {/* CONNECT & SUBSCRIBE SECTION */}
      <div id="subscribe-form" className={`relative z-20 py-20 px-4 sm:px-8 overflow-hidden transition-colors duration-500 ${isDark ? 'bg-[#070503]' : 'bg-white'}`}>

        {/* Ambient Glowing Orbs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
              x: [0, 30, 0],
              y: [0, -20, 0]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className={`absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[380px] sm:w-[550px] h-[380px] sm:h-[550px] rounded-full blur-[120px] ${isDark ? 'bg-gradient-to-tr from-orange-600/30 to-amber-500/20' : 'bg-gradient-to-tr from-orange-500/15 to-amber-400/10'}`}
          />

          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.2, 0.4, 0.2],
              x: [0, -40, 0],
              y: [0, 30, 0]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className={`absolute bottom-1/4 right-1/3 translate-x-1/2 translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full blur-[130px] ${isDark ? 'bg-gradient-to-br from-red-600/25 to-orange-500/20' : 'bg-gradient-to-br from-orange-500/15 to-rose-400/10'}`}
          />

          <div className={`absolute inset-0 ${isDark ? 'bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)]' : 'bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)]'} bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]`} />
        </div>

        {/* Floating Top Ribbon */}
        <div className="absolute top-0 right-0 w-36 sm:w-60 h-16 sm:h-28 bg-gradient-to-l from-[#FF5100] to-orange-600 transform translate-x-8 -translate-y-8 rotate-12 pointer-events-none shadow-[0_10px_30px_rgba(255,81,0,0.5)] z-20 rounded-b-3xl border-b border-l border-white/30 backdrop-blur-md" />

        {/* Main Glass Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className={`relative z-10 w-full max-w-4xl mx-auto py-12 px-6 sm:px-14 rounded-[38px] backdrop-blur-2xl border shadow-2xl text-center overflow-hidden transition-colors duration-500 ${isDark
              ? 'bg-zinc-900/40 border-white/15 shadow-[0_25px_80px_-15px_rgba(0,0,0,0.8),0_0_30px_0_rgba(255,81,0,0.12)] text-white'
              : 'bg-neutral-100/70 border-neutral-200/80 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.08),0_0_30px_0_rgba(255,81,0,0.08)] text-neutral-900'
            }`}
        >
          {/* Glass Reflection Highlight */}
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-gradient-to-br from-white/20 via-white/5 to-transparent rounded-full blur-2xl pointer-events-none" />

          {/* Sparkle Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full backdrop-blur-md border text-xs font-semibold mb-6 shadow-inner ${isDark ? 'bg-white/10 border-white/20 text-orange-400' : 'bg-white border-neutral-200 text-[#FF5100]'
              }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FF5100] animate-pulse" />
            <span>JOIN OUR EXCLUSIVE NETWORK</span>
          </motion.div>

          <div className="relative mb-10 select-none">
            <h2 className={`text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight filter ${isDark ? 'text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-400 drop-shadow-[0_2px_10px_rgba(255,255,255,0.15)]' : 'text-transparent bg-clip-text bg-gradient-to-b from-neutral-900 via-neutral-800 to-neutral-600'
              }`}>
              CONNECT WITH <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5100] via-[#FF6A13] to-amber-500 drop-shadow-[0_0_20px_rgba(255,81,0,0.4)]">US</span>
            </h2>
            <p className={`mt-3 text-sm sm:text-base font-medium max-w-lg mx-auto leading-relaxed ${isDark ? 'text-zinc-400' : 'text-neutral-600'}`}>
              Stay updated with our latest growth insights, strategies, and exclusive digital performance techniques.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="relative max-w-3xl mx-auto">
            {/* Outer Capsule Container */}
            <div className={`relative p-2.5 sm:p-3.5 rounded-[32px] sm:rounded-full backdrop-blur-xl border flex flex-col sm:flex-row items-center gap-3.5 transition-all ${isDark ? 'bg-black/60 border-white/15 shadow-[0_15px_40px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(255,255,255,0.2)]' : 'bg-white/80 border-neutral-200 shadow-[0_15px_30px_rgba(0,0,0,0.05)]'
              }`}>

              {/* Input 1: Full Name */}
              <div className="relative w-full sm:w-1/2 group">
                <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none z-10">
                  <User className={`w-4 h-4 transition-colors duration-200 ${focusedInput === 'name' ? 'text-[#FF5100]' : isDark ? 'text-zinc-400' : 'text-neutral-400'}`} />
                </div>
                <input
                  type="text"
                  required
                  value={fullName}
                  onFocus={() => setFocusedInput('name')}
                  onBlur={() => setFocusedInput(null)}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full Name"
                  className={`w-full font-extrabold pl-12 pr-6 py-3.5 sm:py-4 rounded-full transition-all text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#FF5100] ${isDark
                      ? 'bg-gradient-to-b from-zinc-200 via-zinc-300 to-zinc-400 text-zinc-950 placeholder-zinc-600 border border-white/60 shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),inset_0_-2px_4px_rgba(0,0,0,0.2),0_4px_12px_rgba(0,0,0,0.3)] focus:border-orange-400'
                      : 'bg-neutral-100 text-neutral-900 placeholder-neutral-400 border border-neutral-200 shadow-[inset_0_1px_2px_rgba(0,0,0,0.05)] focus:bg-white focus:border-[#FF5100]'
                    }`}
                />
                {isDark && <div className="absolute top-1/2 -translate-y-1/2 left-3 right-3 h-[45%] bg-gradient-to-b from-white/40 to-transparent rounded-full pointer-events-none" />}
              </div>

              {/* Input 2: Email */}
              <div className="relative w-full sm:w-1/2 group">
                <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none z-10">
                  <Mail className={`w-4 h-4 transition-colors duration-200 ${focusedInput === 'email' ? 'text-[#FF5100]' : isDark ? 'text-zinc-400' : 'text-neutral-400'}`} />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onFocus={() => setFocusedInput('email')}
                  onBlur={() => setFocusedInput(null)}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="xyz@gmail.com"
                  className={`w-full font-extrabold pl-12 pr-6 py-3.5 sm:py-4 rounded-full transition-all text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#FF5100] ${isDark
                      ? 'bg-gradient-to-b from-zinc-200 via-zinc-300 to-zinc-400 text-zinc-950 placeholder-zinc-600 border border-white/60 shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),inset_0_-2px_4px_rgba(0,0,0,0.2),0_4px_12px_rgba(0,0,0,0.3)] focus:border-orange-400'
                      : 'bg-neutral-100 text-neutral-900 placeholder-neutral-400 border border-neutral-200 shadow-[inset_0_1px_2px_rgba(0,0,0,0.05)] focus:bg-white focus:border-[#FF5100]'
                    }`}
                />
                {isDark && <div className="absolute top-1/2 -translate-y-1/2 left-3 right-3 h-[45%] bg-gradient-to-b from-white/40 to-transparent rounded-full pointer-events-none" />}
              </div>

            </div>

            <div className="mt-8 flex flex-col items-center justify-center">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 35px rgba(255,81,0,0.7)" }}
                whileTap={{ scale: 0.96 }}
                type="submit"
                className="relative overflow-hidden group bg-gradient-to-r from-[#FF5100] via-[#FF6A13] to-[#E63900] text-white font-black text-base sm:text-lg px-12 py-3.5 sm:py-4 rounded-full shadow-[0_10px_30px_rgba(255,81,0,0.4)] border border-orange-300/40 transition-all duration-300 flex items-center gap-2.5 tracking-wide cursor-pointer"
              >
                <div className="absolute -top-12 -bottom-12 -left-16 w-12 bg-white/30 rotate-12 transition-all duration-1000 group-hover:left-[120%] pointer-events-none blur-sm" />

                <AnimatePresence mode="wait">
                  {isSubscribed ? (
                    <motion.div
                      key="subscribed"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2 text-white"
                    >
                      <CheckCircle2 className="w-5 h-5 text-white animate-bounce" />
                      <span>Subscribed!</span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="subscribe"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2"
                    >
                      <span>Subscribe</span>
                      <Send className="w-4 h-4 text-orange-200 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              <div className={`mt-4 flex items-center justify-center gap-1.5 text-xs font-medium ${isDark ? 'text-zinc-500' : 'text-neutral-500'}`}>
                <ShieldCheck className={`w-3.5 h-3.5 ${isDark ? 'text-zinc-400' : 'text-neutral-400'}`} />
                <span>100% secure. We respect your privacy & zero spam.</span>
              </div>
            </div>
          </form>
        </motion.div>
      </div>

    </div>
  );
}