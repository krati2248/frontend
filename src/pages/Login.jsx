import { useNavigate, Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import {jwtDecode} from 'jwt-decode';
import { toast } from 'react-toastify';
import { useEffect } from 'react';

const Login = () => {
   const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  useEffect(() => {
      if (location.state?.message) {
        toast.success(location.state.message);
        window.history.replaceState({}, document.title);
      }
    }, []);
  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axios.post("https://summarizer-backend-93cg.onrender.com/login", formData, {
        withCredentials: true,
      });
      toast.success("Logged in successfully!");
      navigate("/");
    } catch (err) {
      const message = err?.response?.data?.message || "Login failed";
      setError(message);
      toast.error(message);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential);
      console.log("Google user:", decoded);

      // Send token to backend for verification
      await axios.post(
        "https://summarizer-backend-93cg.onrender.com/auth/google",
         {
        email: decoded.email,
        name: decoded.name,
        googleId: decoded.sub,  
        image: decoded.picture,
      },
        { withCredentials: true }
      );

      toast.success("Google login successful!");
      navigate("/");
    } catch (error) {
      console.error("Google login failed:", error);
      toast.error("Google login failed");
    }
  };

  const handleGoogleError = () => {
    toast.error("Google Sign-In failed. Try again.");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
        <h3 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          Login
        </h3>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-md mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Email address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2 
              focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2 
              focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-medium py-2 rounded-md 
            hover:bg-blue-700 transition duration-200"
          >
            Login
          </button>

          <p className="text-center text-gray-600 text-sm mt-3">
            Don’t have an account?{" "}
            <Link to="/register" className="text-blue-600 hover:underline">
              Register
            </Link>
          </p>
        </form>

        {/* Divider */}
        <div className="flex items-center my-4">
          <hr className="flex-grow border-gray-300" />
          <span className="mx-2 text-gray-500">or</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        {/* Google Login */}
        <div className="flex justify-center">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
          />
        </div>
      </div>
    </div>
  );

};

export default Login;

