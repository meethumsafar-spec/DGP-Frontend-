import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Star, MessageSquare, ThumbsUp, Quote, ChevronRight, ChevronLeft, Award } from "lucide-react";

/* Import Swiper React components and modules */
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

/* Import Swiper styles */
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const testimonials = [
  {
    id: 1,
    name: "RIYA SHARMA",
    role: "Product Designer at DesignCo",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    rating: 5,
    tag: "UI/UX Redesign",
    feedback:
      "Great team with excellent communication! They completely understood our vision and delivered an outstanding website that increased user engagement by 180%. Truly exceeded all our expectations.",
  },
  {
    id: 2,
    name: "ARUN KUMAR",
    role: "Founder, GrowthScale",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    rating: 5,
    tag: "SEO & Growth",
    feedback:
      "Outstanding digital growth agency! Our search traffic went up by over 200% within just four months of working together. Their strategic approach to performance marketing is top tier.",
  },
  {
    id: 3,
    name: "SANYA VERMA",
    role: "CMO, TechFlow",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
    rating: 5,
    tag: "Full-stack Dev",
    feedback:
      "The engineering team brought robust code quality and lightning-fast animations to our SaaS product. Highly reliable, communicative, and deadline-driven partners.",
  },
  {
    id: 4,
    name: "VIKRAM MEHTA",
    role: "Head of Marketing, Apex",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    rating: 5,
    tag: "Brand Refresh",
    feedback:
      "Transformative brand identity makeover. The response from our corporate client base has been overwhelmingly positive. Their attention to subtle visual details made all the difference.",
  },
  {
    id: 5,
    name: "ANANYA ROY",
    role: "VP Marketing, NovaApp",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
    rating: 5,
    tag: "Mobile App Strategy",
    feedback:
      "Working with this squad felt like expanding our internal team. Seamless collaboration, weekly transparency, and conversion-focused designs that actually move the needle.",
  },
];

function BackgroundPattern({ isDark }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <motion.div
        className="absolute inset-0 flex flex-wrap items-center justify-around opacity-40"
        animate={{
          x: ["0%", "1.5%", "-1.5%", "0%"],
          y: ["0%", "-1.5%", "1.5%", "0%"],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg className="w-full h-full absolute inset-0" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="bhagwa-dot-grid" width="56" height="56" patternUnits="userSpaceOnUse">
              <circle
                cx="28"
                cy="28"
                r="1.75"
                className={isDark ? "fill-amber-500/40" : "fill-orange-600/30"}
              />
              <path
                d="M 28 28 L 84 28 M 28 28 L 28 84"
                fill="none"
                stroke={isDark ? "rgba(245, 130, 32, 0.12)" : "rgba(234, 88, 12, 0.08)"}
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#bhagwa-dot-grid)" />
        </svg>
      </motion.div>

      <motion.div
        className={`absolute -top-12 left-1/4 w-80 h-80 rounded-full blur-[110px] pointer-events-none ${
          isDark ? "bg-amber-500/15" : "bg-orange-600/10"
        }`}
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.35, 0.6, 0.35],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}

function TestimonialCard({ item, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative flex w-full max-w-[380px] shrink-0 flex-col select-none group mx-auto my-6"
    >
      {/* CARD TOP HEADER: Avatar + Name + Rating */}
      <div className="relative flex items-end z-20">
        
        {/* CIRCULAR AVATAR */}
        <div className="relative z-30 h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-full border-[5px] border-white bg-zinc-800 shadow-xl overflow-hidden transition-transform duration-300 group-hover:scale-105">
          <img
            src={item.avatar}
            alt={item.name}
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* TOP ORANGE HEADER BAR */}
        <div className="relative z-10 -ml-10 sm:-ml-12 flex-1 rounded-tr-[28px] rounded-tl-[24px] bg-gradient-to-r from-[#ff5500] to-[#ff3300] py-3.5 pl-12 sm:pl-14 pr-5 text-right shadow-md border-t border-r border-orange-400/40">
          
          {/* Outlined Name Typography */}
          <h3 className="text-lg sm:text-xl font-black tracking-wider uppercase text-transparent [-webkit-text-stroke:1.2px_#ffffff] drop-shadow-sm leading-tight">
            {item.name}
          </h3>

          {/* Rating Stars & Subtitle Tag */}
          <div className="mt-1 flex items-center justify-end gap-1">
            <span className="mr-2 text-[10px] font-bold uppercase tracking-wider text-white/90 bg-black/20 px-2 py-0.5 rounded-full">
              {item.tag}
            </span>
            {[...Array(item.rating)].map((_, i) => (
              <Star
                key={i}
                className="h-3.5 w-3.5 fill-white text-white drop-shadow"
              />
            ))}
          </div>
        </div>
      </div>

      {/* LOWER MAIN CARD BODY */}
      <div className="relative z-10 -mt-2 w-full rounded-b-[28px] rounded-tr-sm rounded-tl-[28px] bg-[#ff5500] p-6 text-white shadow-2xl transition-all duration-300 group-hover:shadow-orange-500/20 group-hover:-translate-y-1">
        
        {/* Inverted Corner SVG Arc Patch */}
        <div className="absolute -top-6 left-10 sm:left-12 z-0 h-6 w-6 pointer-events-none text-[#ff5500]">
          <svg className="w-full h-full fill-current" viewBox="0 0 24 24">
            <path d="M 0,24 A 24,24 0 0,0 24,0 L 0,0 Z" />
          </svg>
        </div>

        {/* Decorative Quote Icon Watermark */}
        <Quote className="absolute right-4 bottom-4 h-16 w-16 text-white/10 rotate-180 pointer-events-none" />

        {/* User Role Badge */}
        <div className="flex items-center gap-1.5 text-xs font-semibold text-orange-100/90 mb-3">
          <Award className="h-3.5 w-3.5 text-orange-200" />
          <span>{item.role}</span>
        </div>

        {/* Testimonial Quote Text */}
        <p className="relative z-10 text-xs sm:text-sm font-semibold leading-relaxed text-white drop-shadow-sm">
          "{item.feedback}"
        </p>

        {/* Card Footer Action / Link */}
        <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-xs font-bold text-white/90">
          <span className="flex items-center gap-1 text-[11px] uppercase tracking-wider opacity-90">
            Verified Review
          </span>
          <span className="flex items-center gap-1 group-hover:underline cursor-pointer">
            Read Story <ChevronRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeedbackSection() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <div className="relative min-h-screen bg-white font-sans text-zinc-900 antialiased selection:bg-orange-500 selection:text-white flex flex-col justify-center overflow-hidden py-16 px-4 sm:px-8">
      
      {/* Background Animated Pattern */}
      <BackgroundPattern isDark={false} />

      {/* HEADER & WATERMARK TITLE SECTION */}
      <div className="relative mb-8 text-center select-none z-10">
        
        {/* Outline Stroked Background Title */}
        <h2 className="text-5xl sm:text-2xl md:text-[130px] font-black uppercase tracking-widest text-transparent [-webkit-text-stroke:2.5px_#ff5500] opacity-60 leading-none">
          FEEDBACK
        </h2>

        {/* Floating Decorative SVG Icons */}
        <div className="absolute top-4 left-[10%] hidden opacity-40 md:block animate-bounce [animation-duration:3s]">
          <ThumbsUp className="w-12 h-12 text-orange-500 stroke-[2.5]" />
        </div>
        <div className="absolute top-8 right-[12%] hidden opacity-40 md:block animate-pulse">
          <MessageSquare className="w-12 h-12 text-orange-500 stroke-[2.5]" />
        </div>
      </div>

      {/* SWIPER CAROUSEL CONTAINER */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-12">
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
            el: ".swiper-custom-pagination",
          }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          breakpoints={{
            640: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
          className="pb-16"
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={item.id} className="py-4">
              <TestimonialCard item={item} index={index} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* CAROUSEL CONTROLS BAR (Navigation Arrows & Pagination Dots) */}
        <div className="flex items-center justify-between mt-6 px-2">
          
          {/* Custom Pagination Bullets */}
          <div className="swiper-custom-pagination flex items-center gap-2 !w-auto" />

          {/* Custom Navigation Arrow Buttons */}
          <div className="flex items-center gap-3">
            <button
              ref={prevRef}
              aria-label="Previous Slide"
              className="h-10 w-10 rounded-full border-2 border-orange-500/40 bg-white text-orange-600 flex items-center justify-center shadow-md hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300 cursor-pointer active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              ref={nextRef}
              aria-label="Next Slide"
              className="h-10 w-10 rounded-full border-2 border-orange-500/40 bg-white text-orange-600 flex items-center justify-center shadow-md hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300 cursor-pointer active:scale-95"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Custom styles for Swiper pagination bullets */}
      <style>{`
        .swiper-custom-pagination .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background: #d4d4d8;
          opacity: 1;
          border-radius: 9999px;
          transition: all 0.3s ease;
        }
        .swiper-custom-pagination .swiper-pagination-bullet-active {
          width: 28px;
          background: #ff5500;
        }
      `}</style>
    </div>
  );
}