import React from 'react';
import { Outlet } from 'react-router';
import Footer from '../pages/Shared/Footer/Footer';
import Navber from '../pages/Shared/navber/Navber';

const RootLayouts = () => {
  return (
    <div className='space-x-10'>
      <Navber/>
      <Outlet/>
      <Footer/>
    </div>
  );
};

export default RootLayouts;