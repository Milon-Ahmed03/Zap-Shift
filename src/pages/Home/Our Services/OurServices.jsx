import React from 'react';
import service from '../../../assets/service.png'

const OurServices = () => {
  return (
    <div className='mt-30 mb-10'>
      {/* bg-secondary rounded-2xl */}

      <div className='bg-secondary rounded-2xl p-10'>

        <h1 className='text-secondary'>sz</h1>
        <div className='text-center'>
          <h1 className='mt-20 text-4xl text-white font-bold'>Our Services</h1>
          <p className='text-white mt-5'>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to <br /> business shipments — we deliver on time, every time.</p>
        </div>


        <section className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-10 mt-10'>

          <div className="w-120 h-100 bg-white rounded-2xl flex flex-col items-center justify-center p-6 space-y-8 hover:shadow-2xl duration-400 hover:scale-105 hover:bg-primary">

            <img src={service} alt="service" className="mb-4 w-30 rounded-full p-4  bg-gradient-to-b from-gray-200 to-white" />
            <h1 className="text-2xl font-bold">Express  & Standard Delivery</h1>
            <p className="text-center mt-2">
              We deliver parcels within 24-72 hours in Dhaka, <br /> Chittagong, Sylhet, Khulna, and Rajshahi. <br /> Express delivery available in Dhaka within 4-6 <br /> hours from pick-up to drop-off.
            </p>

          </div>

          <div className="w-120 h-100 bg-white rounded-2xl flex flex-col items-center justify-center p-6 space-y-8 hover:shadow-2xl duration-400 hover:scale-105 hover:bg-primary">

            <img src={service} alt="service" className="mb-4 w-30 rounded-full p-4  bg-gradient-to-b from-gray-200 to-white" />
            <h1 className="text-2xl font-bold">Nationwide Delivery</h1>
            <p className="text-center mt-2">
              We deliver parcels nationwide <br /> with home delivery in every district, <br />ensuring your products reach <br /> customers within 48-72 hours.
            </p>

          </div>

          <div className="w-120 h-100 bg-white rounded-2xl flex flex-col items-center justify-center p-6 space-y-8 hover:shadow-2xl duration-400 hover:scale-105 hover:bg-primary">

            <img src={service} alt="service" className="mb-4 w-30 rounded-full p-4  bg-gradient-to-b from-gray-200 to-white" />
            <h1 className="text-2xl font-bold">Fulfillment Solution</h1>
            <p className="text-center mt-2">
            We also offer customized service <br /> with inventory management support, <br />online order processing, packaging, <br /> and after sales support.
            </p>

          </div>

          <div className="w-120 h-100 bg-white rounded-2xl flex flex-col items-center justify-center p-6 space-y-8 hover:shadow-2xl duration-400 hover:scale-105 hover:bg-primary">

            <img src={service} alt="service" className="mb-4 w-30 rounded-full p-4  bg-gradient-to-b from-gray-200 to-white" />
            <h1 className="text-2xl font-bold">Cash on Home Delivery</h1>
            <p className="text-center mt-2">
              100% cash on delivery. <br /> anywhere in Bangladesh with <br /> guaranteed safety <br /> of your product.
            </p>

          </div>

          <div className="w-120 h-100 bg-white rounded-2xl flex flex-col items-center justify-center p-6 space-y-8 hover:shadow-2xl duration-400 hover:scale-105 hover:bg-primary">

            <img src={service} alt="service" className="mb-4 w-30 rounded-full p-4  bg-gradient-to-b from-gray-200 to-white" />
            <h1 className="text-2xl font-bold">Corporate Service / <br /> Contract  In Logistics</h1>
            <p className="text-center mt-2">
              Customized corporate services <br /> which includes warehouse <br /> and inventory <br /> management support.
            </p>

          </div>

          <div className="w-120 h-100 bg-white rounded-2xl flex flex-col items-center justify-center p-6 space-y-8 hover:shadow-2xl duration-400 hover:scale-105 hover:bg-primary">

            <img src={service} alt="service" className="mb-4 w-30 rounded-full p-4  bg-gradient-to-b from-gray-200 to-white" />
            <h1 className="text-2xl font-bold">Parcel Return</h1>
            <p className="text-center mt-2">
             Through our reverse logistics facility <br /> we allow end customers to <br />return or exchange their products <br /> with online business merchants.
            </p>

          </div>

        </section>

      </div>

    </div>
  );
};

export default OurServices;