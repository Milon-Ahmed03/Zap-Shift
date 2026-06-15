import React from 'react';
import 'swiper/css';
import { Swiper, SwiperSlide } from 'swiper/react';
import amazon from '../../../../assets/brands/amazon.png'
import amazonV from '../../../../assets/brands/amazon_vector.png'
import casio from '../../../../assets/brands/casio.png'
import mosnstar from '../../../../assets/brands/moonstar.png'
import randstat from '../../../../assets/brands/randstad.png'
import star from '../../../../assets/brands/star.png'
import start from '../../../../assets/brands/start_people.png'
import { Autoplay } from 'swiper/modules';

const brandLogos = [amazon, amazonV, casio, mosnstar, randstat, star, start];

const Brands = () => {
  return (
    <div className="text-center mt-20">

      {/* 🔹 Heading */}
      <h1 className="text-4xl text-secondary font-bold mb-10">
        We've helped thousands of sales teams
      </h1>

      {/* 🔹 Slider */}
      <Swiper
        loop={true}
        slidesPerView={4}
        centeredSlides={true}
        spaceBetween={30}
        grabCursor={true}
        modules={[Autoplay]}
        autoplay={{
          delay: 1000,
          disableOnInteraction: false,
        }}
      >
        {
          brandLogos.map((logo, index) => (
            <SwiperSlide key={index}>
              <img className="mx-auto h-12 object-contain" src={logo} alt="" />
            </SwiperSlide>
          ))
        }
      </Swiper>

    </div>
  );
};

export default Brands;