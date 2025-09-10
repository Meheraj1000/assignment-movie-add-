import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { useAuth } from "./AuthProvider";
import { Eye, EyeOff } from "lucide-react";
import { FcGoogle } from "react-icons/fc";

const Login = () => {
  const { handleLogin, handleGoogleLogin } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await handleLogin(email, password);
      Swal.fire("Success", "Login successful!", "success");
      navigate("/");
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  };

  const handleGoogle = async () => {
    try {
      await handleGoogleLogin();
      Swal.fire("Success", "Google login successful!", "success");
      navigate("/");
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6">
      <div className="flex flex-col md:flex-row items-center max-w-5xl w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        
        {/* Left Side - Welcome Banner */}
        <div className="hidden md:flex flex-1 flex-col items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-10">
          <h2 className="text-4xl font-bold mb-4">Welcome Back 🎬</h2>
          <p className="text-lg opacity-90 text-center">
            Login to continue your movie journey, manage watchlists, and explore recommendations.
          </p>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex-1 w-full p-10">
          <h1 className="text-3xl font-bold text-center mb-6">Login</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <input
              type="email"
              placeholder="Email Address"
              className="input input-bordered w-full rounded-xl"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="input input-bordered w-full rounded-xl pr-12"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="absolute right-3 top-3 text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end text-sm">
              <NavLink to="/reset-password" className="text-indigo-600 hover:underline">
                Forgot password?
              </NavLink>
            </div>

            {/* Login Button */}
            <button type="submit" className="btn btn-primary w-full rounded-xl">
              Login
            </button>

            {/* Google Login */}
            <button
              onClick={handleGoogle}
              type="button"
              className="btn btn-outline w-full flex justify-center items-center gap-2 rounded-xl"
            >
              <FcGoogle size={22} /> Login with Google
            </button>

            {/* Register Redirect */}
            <p className="text-center text-gray-600 mt-3">
              Don’t have an account?{" "}
              <NavLink to="/register" className="text-indigo-600 font-semibold hover:underline">
                Register here
              </NavLink>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
