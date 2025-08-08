import React from 'react';
import { Navigation, Pagination, Scrollbar, A11y,Autoplay } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

import img1 from '../assets/slider/slider-1.jpg'
import img2 from '../assets/slider/slider-2.jpg'
import img3 from '../assets/slider/slider-3.jpg'
import img4 from '../assets/slider/slider-4.jpeg'
import img5 from '../assets/slider/slider-5.jpg'
import img6 from '../assets/slider/slider-6.jpg'



const Slider = () => {
    return (
        <div className='p-2 md:p-4 lg:p-2'>
           <Swiper
       
        modules={[Navigation, Pagination, Scrollbar, A11y,Autoplay]}
        spaceBetween={0}
        slidesPerView={3}
        navigation
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        autoplay={{
            delay: 1500,
            disableOnInteraction: false,
          }}
        onSwiper={(swiper) => console.log(swiper)}
        onSlideChange={() => console.log(' ')}
      >
       

        <SwiperSlide><img className='w-[300px] md:w-[600px] h-[150px] md:h-[300px]' src={img1} alt="" /></SwiperSlide>
        <SwiperSlide><img className='w-[300px] md:w-[600px] h-[150px] md:h-[300px]' src={img2} alt="" /></SwiperSlide>
        <SwiperSlide><img className='w-[300px] md:w-[600px] h-[150px] md:h-[300px]' src={img3} alt="" /></SwiperSlide>
        <SwiperSlide><img className='w-[300px] md:w-[600px] h-[150px] md:h-[300px]' src={img4} alt="" /></SwiperSlide>
        <SwiperSlide><img className='w-[300px] md:w-[600px] h-[150px] md:h-[300px]' src={img5} alt="" /></SwiperSlide>
        <SwiperSlide><img className='w-[300px] md:w-[600px] h-[150px] md:h-[300px]' src={img6} alt="" /></SwiperSlide>

       
      </Swiper> 
        </div>
    );
};

export default Slider;