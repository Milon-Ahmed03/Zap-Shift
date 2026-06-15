import React from 'react';
import { FcGoogle } from 'react-icons/fc';
import useAuth from '../../../hooks/useAuth';
import { useLocation, useNavigate } from 'react-router';


const GoogleLogin = () => {

  const location = useLocation();
  const navigate = useNavigate();


  const { signInGoogle } = useAuth();

  const handleGoogleLogin = () => {
    signInGoogle()
      .then(result => {
        navigate(location?.state || '/')
        console.log(result.user)
      })
      .catch(err => {
        console.log(err)
      })
  }

  return (
    <div>
      <button
        onClick={handleGoogleLogin}
        type="button"
        className="btn bg-gray-300 btn-block gap-2 text-xl"

      >
        <FcGoogle /> Register with Google
      </button>
    </div>
  );
};

export default GoogleLogin;