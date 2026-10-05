import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

const industries = [
  { title: 'Health Care', image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=600&auto=format&fit=crop' },
  { title: 'Dental', image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=600&auto=format&fit=crop' },
  { title: 'Oil & Gas', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop' },
  { title: 'Finance', image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=600&auto=format&fit=crop' },
  { title: 'Gift Delivery', image: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?q=80&w=600&auto=format&fit=crop' },
  { title: 'Real Estate', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=600&auto=format&fit=crop' },
  { title: 'Fashion', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=600&auto=format&fit=crop' },
  { title: 'Drop shipping', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=600&auto=format&fit=crop' },
];

export default function TopIndustries() {
  return (
    /* w-screen and overflow-x-hidden ensure it forces full width without horizontal scrollbars */
    <section className="h-screen w-screen overflow-x-hidden flex flex-col justify-center bg-white box-border py-8">
      {/* Inner container with max-width and responsive horizontal padding */}
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 h-full flex flex-col justify-center">
        
        {/* Section Header */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none text-center uppercase mb-6 md:mb-10 shrink-0 bg-gradient-to-r from-orange-600 via-amber-500 to-orange-300 bg-clip-text text-transparent">
          OUR TOP RANK INDUSTRIES
        </h2>

        {/* Desktop & Tablet Grid View */}
        <div className="hidden md:grid grid-cols-4 gap-4 lg:gap-6 flex-1 items-center max-h-[75vh]">
          {industries.map((item, index) => (
            <IndustryCard key={index} item={item} />
          ))}
        </div>

        {/* Mobile Swipeable Carousel View */}
        <div className="block md:hidden flex-1 flex items-center w-full">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={16}
            slidesPerView={1.2}
            centeredSlides={true}
            loop={true}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="w-full pb-8"
          >
            {industries.map((item, index) => (
              <SwiperSlide key={index} className="h-full flex items-center">
                <IndustryCard item={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </section>
  );
}

function IndustryCard({ item }) {
  return (
    <div className="relative group overflow-hidden rounded-2xl shadow-md w-full h-[62vh] md:h-full aspect-[4/5] bg-gray-100 border border-orange-200/60 mx-auto">
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-4 text-center">
        <span className="text-white font-bold text-lg md:text-xl tracking-wide drop-shadow-md">
          {item.title}
        </span>
      </div>
    </div>
  );
}