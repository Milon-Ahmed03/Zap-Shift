import React from 'react';
import Logo from '../../../components/logo/Logo';
import { Link, NavLink } from 'react-router';
import useAuth from '../../../hooks/useAuth';
import { TbBikeFilled } from 'react-icons/tb';

const Navber = () => {


  const { user, logOut } = useAuth();

  const handleLogOut = () => {
    logOut()
      .then()
      .catch(err => {
        console.log(err)
      })
  } 

  const links = <>
    <li className='text-2xl'><NavLink to="" >Services</NavLink></li>
    <li className='text-2xl'><NavLink to="/Coverage" >Coverage</NavLink></li>
    <li className='text-2xl'><NavLink to="/AboutUs" >About Us</NavLink></li>
    <li className='text-2xl'><NavLink to="/Send-Parcel" >Send Parcel</NavLink></li>


    {
      user && <>
          <li className='text-2xl'><NavLink to="/dashboard/my-parcels" >My Parcel</NavLink></li>
      </>
    }


  </>

  return (
    <div className="navbar bg-base-100 shadow-sm rounded-xl p-8">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            {links}
          </ul>
        </div>
        <div className="btn btn-ghost text-xl"><Logo /></div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {links}
        </ul>
      </div>

      {/* Login */}
      <div className="navbar-end gap-2">
        {
          user ?
            <button className='btn border border-gray-400 px-8 py-7 font-bold rounded-md bg-white text-xl hover:bg-secondary hover:text-white' onClick={handleLogOut}>LogOut</button>
            :
            <Link className='btn border border-gray-400 px-8 py-7 font-bold rounded-md bg-white text-xl hover:bg-secondary hover:text-white' to="/Login">Login</Link>
        }
        <Link className='btn bg-primary px-8 py-7 font-bold rounded-md text-xl hover:bg-secondary hover:text-white' to="/Rider">Be a rider <TbBikeFilled /> </Link>
      </div>


    </div>
  );
};

export default Navber;