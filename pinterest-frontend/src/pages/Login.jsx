import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaPinterest as FaPinterestLogo } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1); // 1 = Request OTP, 2 = Verify OTP
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    try {
      setError("");
      await axios.post("http://localhost:5000/api/auth/login", { email });
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to request OTP");
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      setError("");
      const res = await axios.post("http://localhost:5000/api/auth/verify-otp", { email, otp });
      // Store token
      localStorage.setItem("token", res.data.token);
      // Navigate to Home
      navigate("/home");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid OTP");
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-gray-50 bg-[url('https://source.unsplash.com/random/1920x1080?abstract')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      
      <div className="relative z-10 bg-white rounded-[2rem] w-full max-w-[450px] p-8 shadow-2xl flex flex-col items-center mx-4">
          <div className="mb-6 flex justify-center mt-2">
             <FaPinterestLogo className="text-4xl text-[#E60023]" />
          </div>
          <h2 className="text-3xl font-bold mb-6 text-center text-gray-800 tracking-tight">Log in with OTP</h2>
          
          {error && <div className="text-[#E60023] bg-red-50 w-full text-center py-2 rounded-lg mb-4 font-semibold text-sm">{error}</div>}

          {step === 1 ? (
            <form onSubmit={handleRequestOtp} className="w-full flex flex-col gap-4">
              <div>
                 <label className="text-sm ml-2 text-gray-600 block mb-1">Email</label>
                 <input 
                   type="email" 
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
                   required
                   placeholder="Enter your registered email" 
                   className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl outline-none focus:border-gray-400 transition-colors" 
                 />
              </div>

              <button type="submit" className="w-full bg-[#E60023] text-white font-bold py-3 rounded-full mt-4 hover:bg-[#ad081b] transition-colors">
                Send OTP
              </button>
              
              <p className="text-center text-sm font-semibold mt-4 text-gray-600">
                Check terminal for OTP after clicking!
              </p>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="w-full flex flex-col gap-4">
              <div>
                 <label className="text-sm ml-2 text-gray-600 block mb-1">Enter OTP</label>
                 <input 
                   type="text" 
                   value={otp}
                   onChange={(e) => setOtp(e.target.value)}
                   required
                   placeholder="6-digit OTP" 
                   maxLength={6}
                   className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl outline-none focus:border-gray-400 transition-colors text-center text-2xl tracking-[0.5em]" 
                 />
              </div>

              <button type="submit" className="w-full bg-[#E60023] text-white font-bold py-3 rounded-full mt-4 hover:bg-[#ad081b] transition-colors">
                Verify & Login
              </button>
            </form>
          )}

          {step === 1 && (
            <>
              <div className="text-center font-bold text-sm my-4 text-gray-400">OR</div>
              <button type="button" className="w-full border-2 border-gray-200 text-gray-700 font-bold py-3 rounded-full flex justify-center items-center gap-2 hover:bg-gray-50 transition-colors">
                <FcGoogle className="text-xl" /> Continue with Google
              </button>

              <p className="text-center text-sm font-semibold mt-6 text-gray-600 mb-2">
                Not on Pinterest yet? <Link to="/register" className="text-black hover:underline">Sign up</Link>
              </p>
            </>
          )}
      </div>
    </div>
  );
};

export default Login;
