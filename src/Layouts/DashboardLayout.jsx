import React from 'react';
import { FaBoxOpen } from 'react-icons/fa';
import { IoMdHome } from 'react-icons/io';
import { LuSettings2 } from 'react-icons/lu';
import { TbSquareToggle } from 'react-icons/tb';
import { Link, NavLink, Outlet } from 'react-router';

const DashboardLayout = () => {
  return (
    <div className="drawer lg:drawer-open">
      <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content">
        {/* Navbar */}
        <nav className="navbar w-full bg-white">
          <label htmlFor="my-drawer-4" aria-label="open sidebar" className="btn btn-square btn-ghost">
            {/* Sidebar toggle icon */}
            <TbSquareToggle className='text-2xl' />
          </label>
          <div className="px-4 text-secondary font-bold">Zap Shift Dashboard</div>
        </nav>
        {/* Page content here */}
        <Outlet></Outlet>
      </div>

      <div className="drawer-side is-drawer-close:overflow-visible">
        <label htmlFor="my-drawer-4" aria-label="close sidebar" className="drawer-overlay"></label>
        <div className="flex min-h-full flex-col items-start bg-white is-drawer-close:w-14 is-drawer-open:w-64">
          {/* Sidebar content here */}
          <ul className="menu w-full grow space-y-3">
            {/* List item */}
            <li>
              <Link to='/' className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Homepage">
                {/* Home icon */}
                <IoMdHome className='text-2xl' />
                <span className="is-drawer-close:hidden">Homepage</span>
              </Link>
            </li>

            {/* Dashboard links */}
           

            <li>
              <NavLink className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="MyParcels" to="/dashboard/my-parcels">
               <FaBoxOpen className='text-2xl' />
                <span className="is-drawer-close:hidden">My Parcels</span>
              </NavLink>
            </li>

            {/* List item */}
            <li>
              <button className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Settings">
                {/* Settings icon */}
                <LuSettings2 className='text-2xl' />
                <span className="is-drawer-close:hidden">Settings</span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;