import React from 'react';
import logo from '../../../../assets/live-tracking.png'
import man from '../../../../assets/safe-delivery.png'
import tiny from '../../../../assets/tiny-deliveryman.png'

const OurFeatures = () => {
  return (
    <div className='mt-20'>
      <div className='mx-20 space-y-6'>
        {/* 1 */}
        <div className='bg-white p-10 rounded-2xl flex gap-20'>
          <img className='w-60' src={logo} alt="logo" />
          <div>
            <h1 className='text-3xl font-bold mt-15'>Live Parcel Tracking</h1>
            <h1 className='font-semibold text-gray-500 mt-5 text-xl'>Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment's journey and get instant status updates for complete peace of mind.</h1>
          </div>
        </div>
        {/* 2 */}
        <div className='bg-white p-10 rounded-2xl flex gap-20'>
          <img className='w-60' src={tiny} alt="logo" />
          <div>
            <h1 className='text-3xl font-bold mt-15'>100% Safe Delivery</h1>
            <h1 className='font-semibold text-gray-500 mt-5 text-xl'>We ensure your parcels are handled with the utmost care and delivered securely to their destination. Our reliable process guarantees safe and damage-free delivery every time.</h1>
          </div>
        </div>
        {/* 3 */}
        <div className='bg-white p-10 rounded-2xl flex gap-20'>
          <img className='w-60' src={man} alt="logo" />
          <div>
            <h1 className='text-3xl font-bold mt-15'>24/7 Call Center Support</h1>
            <h1 className='font-semibold text-gray-500 mt-5 text-xl'>Our dedicated support team is available around the clock to assist you with any questions, updates, or delivery concerns—anytime you need us.</h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurFeatures;