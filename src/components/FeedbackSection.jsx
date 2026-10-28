import React, {useEffect, useRef} from 'react';
import {motion, useInView} from 'framer-motion';
import {
  Star,
  MessageSquare,
  ThumbsUp,
  Quote,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import {Swiper, SwiperSlide} from 'swiper/react';
import {Autoplay, Pagination} from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  {
    id: 1,
    name: 'Shweta',
    rating: 5,
    tag: 'UI/UX Redesign',
    feedback:
      'We had a great experience with digital growth partner . Their team provides professional digital marketing services in noida and understand business requirements really well. The team is responsive , Creative and self oriented . Highly Recommend 🤗',
  },
  {
    id: 2,
    name: 'Babita',
    rating: 5,
    tag: 'SEO & Growth',
    feedback:
      'I had a great experience with this Google Ads agency in Noida. The team was professional, responsive, and explained the advertising strategy clearly. Their approach to keyword targeting and campaign management was helpful, and communication was smooth throughout. Overall, a good experience with a professional digital marketing team.😊',
  },
  {
    id: 3,
    name: 'Maya',
    rating: 5,
    tag: 'Full-stack Dev',
    feedback:
      'Digital Growth Partner is a reliable Digital marketing company in Noida. Their team is professional, responsive, and delivers effective digital marketing solutions. Highly recommended for businesses looking to grow online!🤗',
  },
  {
    id: 4,
    name: 'The Armstrongs',
    rating: 5,
    tag: 'Brand Refresh',
    feedback:
      'Really found skilled team from India. I hired Digital Growth Partner Tech for Google ads and satisfied with ROI. Great Agency based in India',
  },
  {
    id: 5,
    name: 'Redd',
    rating: 5,
    tag: 'Mobile App Strategy',
    feedback:
      'Samar is really impressive and helped me to solve all my website issue. I would recommend him and his team to all business owners for digital marketing solutions. Nicole',
  },
];

const getInitials = name =>
  name
    .trim()
    .split(/\s+/)
    .map(word => word.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();

const BackgroundPattern = ({isDark, isActive}) => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    <motion.div
      className="absolute inset-0 flex flex-wrap items-center justify-around opacity-40"
      animate={isActive ? {
        x: ['0%', '1.5%', '-1.5%', '0%'],
        y: ['0%', '-1.5%', '1.5%', '0%'],
      } : { x: '0%', y: '0%' }}
      transition={{
        duration: 25,
        repeat: isActive ? Infinity : 0,
        ease: 'easeInOut',
      }}
    >
      <svg
        className="w-full h-full absolute inset-0"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="bhagwa-dot-grid"
            width="56"
            height="56"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="28"
              cy="28"
              r="1.75"
              className={
                isDark ? 'fill-amber-500/40' : 'fill-orange-600/30'
              }
            />

            <path
              d="M 28 28 L 84 28 M 28 28 L 28 84"
              fill="none"
              stroke={
                isDark
                  ? 'rgba(245, 130, 32, 0.12)'
                  : 'rgba(234, 88, 12, 0.08)'
              }
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#bhagwa-dot-grid)" />
      </svg>
    </motion.div>

    <motion.div
      className={`absolute -top-12 left-1/4 w-80 h-80 rounded-full blur-[110px] pointer-events-none ${
        isDark ? 'bg-amber-500/15' : 'bg-orange-600/10'
      }`}
      animate={isActive ? {
        scale: [1, 1.25, 1],
        opacity: [0.35, 0.6, 0.35],
      } : { scale: 1, opacity: 0.35 }}
      transition={{
        duration: 9,
        repeat: isActive ? Infinity : 0,
        ease: 'easeInOut',
      }}
    />
  </div>
);

const TestimonialCard = ({item, index}) => {
  const initials = getInitials(item.name);

  return (
    <motion.div
      initial={{opacity: 0, y: 30}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.5, delay: index * 0.1}}
      className="relative flex w-full max-w-[380px] shrink-0 select-none group mx-auto my-6"
    >
      <div className="relative w-full">
        <div className="relative flex items-end z-20">
          <div className="relative z-30 h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-full border-[5px] border-white bg-[#FF1A00] shadow-xl overflow-hidden flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <span className="text-xl sm:text-2xl font-black uppercase text-white">
              {initials}
            </span>
          </div>

          <div className="relative z-10 -ml-10 sm:-ml-12 flex-1 rounded-tr-[28px] rounded-tl-[24px] bg-gradient-to-r from-[#ff5500] to-[#ff3300] py-3.5 pl-12 sm:pl-14 pr-5 text-right shadow-md border-t border-r border-orange-400/40">
            <h3 className="text-lg sm:text-xl font-black tracking-wider uppercase text-transparent [-webkit-text-stroke:1.2px_#ffffff] drop-shadow-sm leading-tight">
              {item.name}
            </h3>

            <div className="mt-1 flex items-center justify-end gap-1">
              {/* <span className="mr-2 text-[10px] font-bold uppercase tracking-wider text-white/90 bg-black/20 px-2 py-0.5 rounded-full">
                {item.tag}
              </span> */}

              {[...Array(item.rating)].map((_, i) => (
                <Star
                  key={i}
                  className="h-3.5 w-3.5 fill-white text-white drop-shadow"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 -mt-2 w-full rounded-b-[28px] rounded-tr-sm rounded-tl-[28px] bg-[#ff5500] p-6 text-white shadow-2xl transition-all duration-300 group-hover:shadow-orange-500/20 group-hover:-translate-y-1">
          <div className="absolute -top-6 left-10 sm:left-12 z-0 h-6 w-6 pointer-events-none text-[#ff5500]">
            <svg className="w-full h-full fill-current" viewBox="0 0 24 24">
              <path d="M 0,24 A 24,24 0 0,0 24,0 L 0,0 Z" />
            </svg>
          </div>

          <Quote className="absolute right-4 bottom-4 h-16 w-16 text-white/10 rotate-180 pointer-events-none" />

          <div className="relative z-10 min-h-[120px] max-h-[120px] overflow-y-auto pr-1 feedback-scroll">
            <p className="text-xs sm:text-sm font-semibold leading-relaxed text-white drop-shadow-sm">
              "{item.feedback}"
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-xs font-bold text-white/90">
            <span className="flex items-center gap-1 text-[11px] uppercase tracking-wider opacity-90">
              Verified Review
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function FeedbackSection() {
  const sectionRef = useRef(null);
  const swiperRef = useRef(null);
  const isVisible = useInView(sectionRef, { once: false, margin: '100px' });

  useEffect(() => {
    const autoplay = swiperRef.current?.autoplay;
    if (!autoplay) return;
    if (isVisible) autoplay.start();
    else autoplay.stop();
  }, [isVisible]);

  const handlePrevious = () => {
    swiperRef.current?.slidePrev();
  };

  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  return (
    <div ref={sectionRef} className="relative min-h-auto bg-white font-sans text-zinc-900 antialiased selection:bg-orange-500 selection:text-white flex flex-col justify-center overflow-hidden py-4 sm:py-14 px-4 sm:px-8">
      <BackgroundPattern isDark={false} isActive={isVisible} />

      <div className="relative mb-2 text-center select-none z-10">
        <h2 className="text-5xl sm:text-2xl md:text-[130px] font-black uppercase tracking-widest text-transparent [-webkit-text-stroke:2.5px_#ff5500] opacity-60 leading-none">
          FEEDBACK
        </h2>

        <div className="absolute top-4 left-[10%] hidden opacity-40 md:block animate-bounce [animation-duration:3s]">
          <ThumbsUp style={{ animationPlayState: isVisible ? 'running' : 'paused' }} className="w-12 h-12 text-orange-500 stroke-[2.5]" />
        </div>

        <div className="absolute top-8 right-[12%] hidden opacity-40 md:block animate-pulse">
          <MessageSquare style={{ animationPlayState: isVisible ? 'running' : 'paused' }} className="w-12 h-12 text-orange-500 stroke-[2.5]" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-2 sm:px-12">
        <Swiper
          modules={[Autoplay, Pagination]}
          onSwiper={swiper => {
            swiperRef.current = swiper;
            if (!isVisible) swiper.autoplay.stop();
          }}
          spaceBetween={30}
          slidesPerView={1}
          loop
          speed={700}
          grabCursor
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{
            clickable: true,
            el: '.swiper-custom-pagination',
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

        <div className="flex items-center justify-between mt-2 px-2">
          <div className="swiper-custom-pagination flex items-center gap-2 !w-auto" />

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={handlePrevious}
              className="h-10 w-10 rounded-full border-2 border-orange-500/40 bg-white text-orange-600 flex items-center justify-center shadow-md hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300 cursor-pointer active:scale-95 touch-manipulation"
            >
              <ChevronLeft className="h-5 w-5 pointer-events-none" />
            </button>

            <button
              type="button"
              aria-label="Next testimonial"
              onClick={handleNext}
              className="h-10 w-10 rounded-full border-2 border-orange-500/40 bg-white text-orange-600 flex items-center justify-center shadow-md hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300 cursor-pointer active:scale-95 touch-manipulation"
            >
              <ChevronRight className="h-5 w-5 pointer-events-none" />
            </button>
          </div>
        </div>
      </div>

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

        .swiper-custom-pagination {
          position: static !important;
          transform: none !important;
        }

        .feedback-scroll {
          scrollbar-width: thin;
          scrollbar-color: rgba(255, 255, 255, 0.35) transparent;
        }

        .feedback-scroll::-webkit-scrollbar {
          width: 4px;
        }

        .feedback-scroll::-webkit-scrollbar-track {
          background: transparent;
        }

        .feedback-scroll::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.35);
          border-radius: 9999px;
        }

        .feedback-scroll::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.55);
        }
      `}</style>
    </div>
  );
}
