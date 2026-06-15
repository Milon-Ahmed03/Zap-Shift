import React from 'react';
import Banner from './Banner/Banner';
import HowItWorks from '../How it Works/HowItWorks';
import OurServices from '../Our Services/OurServices';
import Brands from './brands/brands';
import Reviews from './reviews/Reviews';
import OurFeatures from './Our Features/OurFeatures';

const reviewsPromise = fetch('/reviews.json').then(res => res.json())

const Home = () => {
  return (
    <div className='w-[1600px] mx-auto'>
      <Banner></Banner>
      <HowItWorks></HowItWorks>
      <OurServices></OurServices>
      <Brands></Brands>
      <OurFeatures></OurFeatures>
      <Reviews reviewsPromise={reviewsPromise}></Reviews>
    </div>
  );
};

export default Home;