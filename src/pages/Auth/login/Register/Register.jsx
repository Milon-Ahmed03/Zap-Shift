import React from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../../../hooks/useAuth';
import { NavLink, useLocation, useNavigate } from 'react-router';
import { FcGoogle } from 'react-icons/fc';
import profileImg from '../../../../assets/image-upload-icon.png'
import GoogleLogin from '../../Google/GoogleLogin';
import axios from 'axios';

const Register = () => {

  const { register, handleSubmit, formState: { errors } } = useForm();

  const { registerUser, update } = useAuth();

  const location = useLocation();
  const navigate = useNavigate();


  const handleRegister = (data) => {
    console.log(data.Photo[0])
    const ProfileImage = data.Photo[0]

    registerUser(data.email, data.password)
      .then(result => {
        console.log(result.user)
        const formData = new FormData();
        formData.append('image', ProfileImage)
        const imageApiUrl = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_host}`
        axios.post(imageApiUrl, formData)
          .then(res => {
            console.log('after image upload', res.data)

            const userProfile = {
              DisplayName: data.name,
              photoURL: res.data.data.url
            }
            update(userProfile)
            .then()
            .catch(err =>{
              console.log(err)
              navigate(location?.state || '/')
            })
          })

      })
      .catch(err => {
        console.log(err)
      })
  }

  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <div className="w-full max-w-md p-8">
        <h3 className="text-4xl font-bold mb-2">Create an Account</h3>
        <p className="text-xl mb-6">Login with ZapShift</p>
        <img className='mb-4 w-18' src={profileImg} alt="" />
        <form onSubmit={handleSubmit(handleRegister)}>
          {/* Name */}
          <div className="form-control">
            <label className=" text-xl font-semibold">
              <span className="">Name</span>
            </label>

            <input
              type="name"
              {...register("name", { required: "Name is required" })}
              className="input  bg-gray-200 w-full rounded-xl"
              placeholder="name"
            />
            {errors.Name && (
              <span className="text-red-600 text-sm mt-1">{errors.Name.message}</span>
            )}
          </div>

          {/* Image */}

          <div className="form-control">
            <label className=" text-xl font-semibold">
              <span className="">Image</span>
            </label>

            <input
              type="file"
              {...register("Photo", { required: "Photo is required" })}
              className="file-input  bg-gray-200 w-full rounded-xl"
              placeholder="Your Image"
            />
            {errors.photo && (
              <span className="text-red-600 text-sm mt-1">{errors.photo.message}</span>
            )}
          </div>

          {/* email */}
          <div className="form-control">
            <label className=" text-xl font-semibold">
              <span className="">Email</span>
            </label>

            <input
              type="email"
              {...register("email", { required: "Email is required" })}
              className="input  bg-gray-200 w-full rounded-xl"
              placeholder="Email"
            />
            {errors.email && (
              <span className="text-red-600 text-sm mt-1">{errors.email.message}</span>
            )}
          </div>

          <div className="form-control">
            <label className=" text-xl font-semibold">
              <span className="">Password</span>
            </label>

            <input
              type="password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
                pattern: {
                  value: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/,
                  message:
                    "Password must contain uppercase, lowercase, number & special character",
                },
              })}
              className="input bg-gray-200 w-full rounded-xl"
              placeholder="Password"
            />
            {errors.password && (
              <span className="text-red-600 text-sm mt-1">{errors.password.message}</span>
            )}
          </div>



          <button type="submit" className="bg-[#bbe734] p-2 rounded w-full text-black text-xl hover:bg-primary font-bold mt-5">
            Register
          </button>

          <div className="text-center mt-5">
            <p className="text-xl">
              Already have an account? {" "}
              <NavLink 
              to="/Login" 
              className="link link-primary text-black text-xl hover:text-blue-700"
              state={location.state}
              >
                Login
              </NavLink>
            </p>
          </div>

          <div className="divider">Or</div>

          <GoogleLogin></GoogleLogin>

        </form>
      </div>
    </div>
  );
};

export default Register;