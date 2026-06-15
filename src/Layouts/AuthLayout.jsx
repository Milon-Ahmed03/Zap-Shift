import React from 'react';
import Logo from '../components/logo/Logo';
import { Outlet } from 'react-router';
import authImage from '../assets/authImage.png'

const AuthLayout = () => {
  return (
    <div className=''>
      <Logo></Logo>

      <div className='flex items-center'>
        <div className='flex-1'>
            <Outlet></Outlet>
        </div>
        <div className='flex-1'>
          <img className=' w-218' src={authImage} alt="" />
        </div>
      </div>

    </div>
  );
};

export default AuthLayout;