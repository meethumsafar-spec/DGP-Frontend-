import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star, MessageSquare, ThumbsUp, Quote, ChevronRight, ChevronLeft, Sparkles, User, Award } from "lucide-react";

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

function TestimonialCard({ item, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative flex w-[310px] sm:w-[380px] shrink-0 flex-col select-none group"
    >
      {/* CARD TOP HEADER: Avatar + Name + Rating */}
      <div className="relative flex items-end z-20">
        
        {/* CIRCULAR AVATAR - Compact size (24px radius, 80px / 96px total diameter frame) */}
        <div className="relative z-30 h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-full border-[5px] border-white bg-zinc-800 shadow-xl overflow-hidden transition-transform duration-300 group-hover:scale-105">
          <img
            src={item.avatar}
            alt={item.name}
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* TOP ORANGE HEADER BAR */}
        {/*
            Math & Geometric Alignment:
            - Avatar size: 80px (sm:96px)
            - Radius: 40px (sm:48px)
            - We slide the header box left with `-ml-10 sm:-ml-12` so its left border aligns exactly with the CENTER vertical line of the avatar circle.
            - We set `pl-12 sm:pl-14` padding inside the header so the name text clears the right half of the circular avatar seamlessly.
        */}
        <div className="relative z-10 -ml-10 sm:-ml-12 flex-1 rounded-tr-[28px] rounded-tl-[24px] bg-gradient-to-r from-[#ff5500] to-[#ff3300] py-3.5 pl-12 sm:pl-14 pr-5 text-right shadow-md border-t border-r border-orange-400/40">
          
          {/* Outlined Name Typography */}
          <h3 className="text-lg sm:text-xl font-black tracking-wider uppercase text-transparent [-webkit-text-stroke:1.2px_#ffffff] drop-shadow-sm leading-tight">
            {item.name}
          </h3>

          {/* Rating Stars & Subtitle Tag */}
          <div className="mt-1 flex items-center justify-end gap-1">
            <span className="mr-2 text-[10px] font-bold uppercase tracking-wider text-white/80 bg-black/20 px-2 py-0.5 rounded-full">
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
      {/* 
          Geometry Notch Solution:
          - We place an SVG notch mask / inverted radius filler directly behind the avatar corner where the card top-left edge meets the avatar curve.
          - Negative top margin `-mt-3` locks the lower body snug with the header above.
      */}
      <div className="relative z-10 -mt-2 w-full rounded-b-[28px] rounded-tr-sm rounded-tl-[28px] bg-[#ff5500] p-6 text-white shadow-2xl transition-all duration-300 group-hover:shadow-orange-500/20 group-hover:-translate-y-1">
        
        {/* Inverted Corner SVG Arc Patch - Fills space under avatar without raw sharp edges */}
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
  const containerRef = useRef(null);

  /* Scroll Progress tracking over extended vertical container */
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  /* Dynamic X transformation for seamless horizontal scroll */
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${(testimonials.length - 1.25) * 26}%`]
  );

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100 antialiased selection:bg-orange-500 selection:text-white">

      {/* EXTENDED SCROLL CONTAINER FOR STICKY SCROLLING */}
      <section
        ref={containerRef}
        className="relative h-[320vh] bg-gradient-to-b from-[#7e828a] via-[#9da0a7] to-[#cbced4] text-zinc-900"
      >
        {/* STICKY VIEWPORT FRAME */}
        <div className="sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden py-8">
          
          {/* --- WATERMARK BACKGROUND TITLE & DECORATIVE ICONS --- */}
          <div className="relative mb-6 sm:mb-10 text-center select-none pointer-events-none">
            
            {/* Outline Stroked Title */}
            <h2 className="text-6xl font-black uppercase tracking-widest text-transparent sm:text-8xl md:text-[140px] [-webkit-text-stroke:2.5px_#ffffff] opacity-80 leading-none">
              FEEDBACK
            </h2>

            {/* Subtitle Badge */}
            <div className="mt-2 inline-flex items-center gap-2 bg-zinc-900/10 backdrop-blur-sm px-4 py-1 rounded-full border border-white/20">
              <span className="text-xs sm:text-sm font-black uppercase tracking-widest text-zinc-800">
                What Our Clients Say
              </span>
            </div>

            {/* Floating Decorative SVG Icons */}
            <div className="absolute top-0 left-[12%] hidden opacity-40 md:block animate-bounce [animation-duration:3s]">
              <ThumbsUp className="w-12 h-12 text-white stroke-[2.5]" />
            </div>
            <div className="absolute top-4 right-[15%] hidden opacity-40 md:block animate-pulse">
              <MessageSquare className="w-12 h-12 text-white stroke-[2.5]" />
            </div>
          </div>

          {/* --- HORIZONTALLY SCROLLING CARDS CONTAINER --- */}
          <motion.div
            style={{ x }}
            className="flex gap-8 sm:gap-12 pl-6 sm:pl-16 md:pl-24 pr-12 items-center"
          >
            {testimonials.map((item, index) => (
              <TestimonialCard key={item.id} item={item} index={index} />
            ))}
          </motion.div>

          {/* SCROLL PROGRESS INDICATOR FOOTER BAR */}
          <div className="absolute bottom-10 left-12 right-12 flex items-center justify-between text-xs font-bold text-zinc-800/80">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-orange-600 animate-ping" />
              <span className="uppercase tracking-wider">Scroll Down to Explore</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 bg-white/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/50">
              <ChevronLeft className="h-4 w-4" />
              <span>Horizontal Scroll Track</span>
              <ChevronRight className="h-4 w-4" />
            </div>
          </div>

          {/* DIAGONAL STRIPES ACCENT AT BOTTOM */}
          <div className="absolute bottom-0 left-0 right-0 h-6 opacity-30 bg-[repeating-linear-gradient(45deg,#ff5500,#ff5500_15px,transparent_15px,transparent_30px)] pointer-events-none" />
        </div>
      </section>

    </div>
  );
}