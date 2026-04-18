import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaPinterest as FaPinterestLogo } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import axios from "axios";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      setError("");
      // Call backend to register
      await axios.post("http://localhost:5000/api/auth/register", { email, password, username });
      setSuccess(true);
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-gray-50 bg-[url('https://source.unsplash.com/random/1920x1080?nature')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      
      <div className="relative z-10 bg-white rounded-[2rem] w-full max-w-[450px] p-8 shadow-2xl flex flex-col items-center mx-4">
          <div className="mb-6 flex justify-center mt-2">
             <FaPinterestLogo className="text-4xl text-[#E60023]" />
          </div>
          <h2 className="text-3xl font-bold mb-2 text-center text-gray-800 tracking-tight">Welcome to Pinterest</h2>
          <p className="text-gray-500 mb-6 text-center text-sm">Find new ideas to try</p>

          {error && <div className="text-[#E60023] bg-red-50 w-full text-center py-2 rounded-lg mb-4 font-semibold text-sm">{error}</div>}
          {success && <div className="text-green-700 bg-green-50 w-full text-center py-2 rounded-lg mb-4 font-semibold text-sm">Registered successfully! Redirecting...</div>}

          <form onSubmit={handleRegister} className="w-full flex flex-col gap-4">
            <div>
               <label className="text-sm ml-2 text-gray-600 block mb-1">Email</label>
               <input 
                 type="email" 
                 required
                 value={email}
                 onChange={(e) => setEmail(e.target.value)}
                 placeholder="Email" 
                 className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl outline-none focus:border-gray-400 transition-colors" 
               />
            </div>
            <div>
               <label className="text-sm ml-2 text-gray-600 block mb-1">Create Password</label>
               <input 
                 type="password" 
                 required
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
                 placeholder="Create a password" 
                 className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl outline-none focus:border-gray-400 transition-colors" 
               />
            </div>
            <div>
               <label className="text-sm ml-2 text-gray-600 block mb-1">Username</label>
               <input 
                 type="text" 
                 required
                 value={username}
                 onChange={(e) => setUsername(e.target.value)}
                 placeholder="Choose a username" 
                 className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl outline-none focus:border-gray-400 transition-colors" 
               />
            </div>

            <button type="submit" className="w-full bg-[#E60023] text-white font-bold py-3 rounded-full mt-4 hover:bg-[#ad081b] transition-colors">
              Continue
            </button>
            <div className="text-center font-bold text-sm my-1">OR</div>
            <button type="button" className="w-full border-2 border-gray-200 text-gray-700 font-bold py-3 rounded-full flex justify-center items-center gap-2 hover:bg-gray-50 transition-colors">
              <FcGoogle className="text-xl" /> Continue with Google
            </button>

            <p className="text-center text-sm font-semibold mt-6 text-gray-600">
              Already a member? <Link to="/login" className="text-black hover:underline">Log in</Link>
            </p>
          </form>
      </div>
    </div>
  );
};

export default Register;
