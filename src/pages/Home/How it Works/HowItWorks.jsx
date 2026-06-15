import React from 'react';
import { GrDeliver } from 'react-icons/gr';

const HowItWorks = () => {
  return (
    <div className='mt-15'>
      <h1 className='text-4xl font-bold text-secondary ml-20 mb-10'>How it Works</h1>


      <div className='ml-20 mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>



        <div className='space-y-4 w-90 h-75 px-6 py-2 rounded-2xl bg-white shadow shadow-secondary hover:shadow-2xl duration-400 hover:scale-105'>
          <GrDeliver className='text-6xl mt-5' />
            <h3 className='text-3xl text-secondary font-semibold'>Booking Pick & Drop</h3>
            <p className='text-[20px]'>From personal packages to <br /> business shipments — we deliver <br /> on time, every time.</p>
        </div>

        <div className='space-y-4 w-90 h-75 px-6 py-2 rounded-2xl bg-white shadow shadow-secondary hover:shadow-2xl duration-400 hover:scale-105'>
          <GrDeliver className='text-6xl mt-5' />
            <h3 className='text-3xl text-secondary font-semibold'>Booking Pick & Drop</h3>
            <p className='text-[20px]'>From personal packages to <br /> business shipments — we deliver <br /> on time, every time.</p>
        </div>

        <div className='space-y-4 w-90 h-75 px-6 py-2 rounded-2xl bg-white shadow shadow-secondary hover:shadow-2xl duration-400 hover:scale-105'>
          <GrDeliver className='text-6xl mt-5' />
            <h3 className='text-3xl text-secondary font-semibold'>Booking Pick & Drop</h3>
            <p className='text-[20px]'>From personal packages to <br /> business shipments — we deliver <br /> on time, every time.</p>
        </div>

        <div className='space-y-4 w-90 h-75 px-6 py-2 rounded-2xl bg-white shadow shadow-secondary hover:shadow-2xl duration-400 hover:scale-105'>
          <GrDeliver className='text-6xl mt-5' />
            <h3 className='text-3xl text-secondary font-semibold'>Booking Pick & Drop</h3>
            <p className='text-[20px]'>From personal packages to <br /> business shipments — we deliver <br /> on time, every time.</p>
        </div>


        


      </div>
    </div>
  );
};

export default HowItWorks;