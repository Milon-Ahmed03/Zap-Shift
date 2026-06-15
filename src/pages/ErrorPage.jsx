import React from 'react';
import errorImg from '../assets/Error.png'
import { NavLink } from 'react-router';


const ErrorPage = () => {
  return (
    <div className='w-400 mx-auto bg-white mt-20 rounded-2xl flex-1 justify-center p-20'>
      <img className='mx-auto w-150 p-20' src={errorImg} alt="" />
      <NavLink to='/' className='block mx-auto bg-primary py-2 px-6 rounded w-40 text-center font-semibold text-xl duration-300 ease-in-out hover:scale-110'>Go Home</NavLink>
    </div>
  );
};

export default ErrorPage;