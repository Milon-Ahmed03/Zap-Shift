import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";

import banner1 from '../../../../assets/banner/banner1.png';
import banner2 from '../../../../assets/banner/banner2.png';
import banner3 from '../../../../assets/banner/banner3.png';
import { BsArrowUpRightCircleFill } from 'react-icons/bs';

const Banner = () => {
  return (
    <Carousel
      autoPlay={true}
      infiniteLoop={true}
      className='mt-10'
    >
      <div>
        <img src={banner1} alt="banner" />
      </div>


      <div>
        <img src={banner2} alt="banner" />
      </div>


      <div>
        <img src={banner3} alt="banner"/>
      </div>
    </Carousel>
  );
};

export default Banner;