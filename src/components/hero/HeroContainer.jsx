import React, { useState, useCallback } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Mousewheel } from 'swiper/modules';
import 'swiper/css';

import HeroSection_1 from './HeroSection_1';
import HeroSection_2 from './HeroSection_2';
import HeroSection_3 from './HeroSection_3';

const HeroContainer = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [swiperRef, setSwiperRef] = useState(null);

  const handleVideoEnd = useCallback(() => {
    if (swiperRef) {
      if (swiperRef.isEnd) {
        swiperRef.slideTo(0); // Loop back to the first slide
      } else {
        swiperRef.slideNext();
      }
    }
  }, [swiperRef]);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <Swiper
        onSwiper={setSwiperRef}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
        direction={'horizontal'}
        speed={700}
        resistanceRatio={0.15}
        modules={[Mousewheel]}
        className="w-full h-full"
      >
        <SwiperSlide className="w-full h-full">
          <HeroSection_1 isActive={activeIndex === 0} onEnd={handleVideoEnd} />
        </SwiperSlide>
        <SwiperSlide className="w-full h-full">
          <HeroSection_3 isActive={activeIndex === 1} onEnd={handleVideoEnd} />
        </SwiperSlide>
        {/* <SwiperSlide className="w-full h-full">
          <HeroSection_2 isActive={activeIndex === 2} onEnd={handleVideoEnd} />
        </SwiperSlide> */}
      </Swiper>
    </div>
  );
};

export default HeroContainer;