import React from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../../hooks/useAuth";
import { FcGoogle } from "react-icons/fc";
import { NavLink, useLocation, useNavigate } from "react-router";
import GoogleLogin from "../Google/GoogleLogin";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { signInUser } = useAuth();

  const location = useLocation();
  const navigate = useNavigate();

  const handleLogin = (data) => {
    console.log("From data", data);
    signInUser(data.email, data.password)
      .then((result) => {
        console.log(result.user);
        navigate(location?.state || '/')
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <div className="w-full max-w-md p-8">
        <h3 className="text-5xl font-bold mb-2">Welcome Back</h3>
        <p className="text-xl mb-6">Login with ZapShift</p>
        <form onSubmit={handleSubmit(handleLogin)} className="space-y-4">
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

          <div className="">
            <a href="#" className="link link-hover underline text-xl">
              Forgot password?
            </a>
          </div>

          <button type="submit" className="bg-[#bbe734] p-2 rounded w-full text-black text-xl hover:bg-primary font-bold">
            Login
          </button>

          <div className="text-center">
            <p className="text-xl">
              Don’t have any account?{" "}
              <NavLink
              to="/register" 
              className="link link-primary text-black text-xl hover:text-blue-700"
              state={location.state}
              >
                Register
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

export default Login;
