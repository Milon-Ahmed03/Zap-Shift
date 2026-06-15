import { NavLink } from 'react-router';
import logo from '../../assets/logo.png'

const Logo = () => {
  return (
    <NavLink>
      <div className='flex items-end'>
      <img src={logo} alt="" />
      <h3 className='text-3xl font-bold -ms-2.5'>ZapShift</h3>
    </div>
    </NavLink>
  );
};

export default Logo;