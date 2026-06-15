import React, { use } from 'react';
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import ReviewCard from './ReviewCard';
import customer from '../../../../assets/customer-top.png'

const Reviews = ({ reviewsPromise }) => {
  const reviwes = use(reviewsPromise);
  console.log(reviwes)
  return (
    <div>
      <div className='text-center mt-20 space-y-5'>
        <img className='mx-auto' src={customer} alt="" />
        <h3 className='text-5xl text-secondary font-bold'>What our customers are sayings</h3>
        <p className='text-xl mb-10'>Enhance posture, mobility, and well-being effortlessly with Posture Pro. Achieve proper alignment, reduce <br /> pain, and strengthen your body with ease!</p>
      </div>

      <Swiper
        loop={true}
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={'3'}
        coverflowEffect={{
          rotate: 30,
          stretch: '50%',
          depth: 200,
          modifier: 1,
          scale: 0.75,
          slideShadows: true,
        }}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        pagination={true}
        modules={[EffectCoverflow, Pagination, Autoplay]}
        className="mySwiper"
      >
        {
          reviwes.map(review => <SwiperSlide key={review.id}>
            <ReviewCard review={review}></ReviewCard>
          </SwiperSlide>)
        }
      </Swiper>
    </div>
  );
};

export default Reviews;