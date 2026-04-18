import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaChevronDown, FaPinterest as FaPinterestLogo } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const LandingPage = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  // Changing text colors based on slide (simulating Pinterest's changing text)
  const colors = ["text-blue-500", "text-yellow-600", "text-green-600", "text-pink-600"];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 4);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full relative overflow-hidden bg-white">
      {/* -------------------- SECTION 1: HERO -------------------- */}
      <section className="min-h-[85vh] flex flex-col md:flex-row items-center justify-center px-4 sm:px-12 lg:px-24 relative mt-10">
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left z-10">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-black mb-2">
            Get your next
          </h1>
          <h2 className={`text-5xl md:text-7xl font-bold tracking-tight mb-8 transition-colors duration-1000 ${colors[activeSlide]}`}>
            {["weeknight dinner idea", "home decor idea", "new look outfit", "green thumb idea"][activeSlide]}
          </h2>

          <div className="flex gap-3 mb-8 justify-center md:justify-start">
            {[0, 1, 2, 3].map((dot) => (
              <div
                key={dot}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeSlide === dot ? "bg-gray-800 scale-125" : "bg-gray-300"
                }`}
              />
            ))}
          </div>

          <div className="w-full flex justify-center md:justify-start">
            <Link to="/register" className="bg-[#E60023] text-white px-6 py-3 rounded-full font-bold text-lg hover:bg-[#ad081b] transition-colors shadow-lg">
              Get Started
            </Link>
          </div>
        </div>

        <div className="flex-1 hidden md:flex relative h-[500px] w-full mt-12 md:mt-0 items-center justify-center">
             {/* Visual mockup of overlapping pins */}
             <div className="relative w-80 h-96 bg-gray-100 rounded-[2rem] overflow-hidden shadow-2xl rotate-6 transform transition-all duration-700 hover:rotate-12 hover:scale-105 z-10">
                <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800" alt="Dinner" className="w-full h-full object-cover" />
             </div>
             <div className="absolute top-10 right-10 w-48 h-64 bg-white rounded-3xl overflow-hidden shadow-xl -rotate-6 transform border-4 border-white z-20">
                <img src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=400" alt="Food" className="w-full h-full object-cover" />
             </div>
             <div className="absolute top-0 right-32 w-16 h-16 bg-[#c5a6ea] rounded-full shadow-lg flex items-center justify-center z-30">
               <span className="text-white text-2xl font-bold italic">📍</span>
             </div>
        </div>
      </section>

      {/* -------------------- SECTION 2: DISCOVER -------------------- */}
      <section className="min-h-screen bg-[#fffebf] flex flex-col md:flex-row items-center justify-center py-20 px-4 sm:px-12 lg:px-32 relative">
         <div className="flex-1 w-full flex justify-center items-center mb-10 md:mb-0">
             <div className="relative w-72 sm:w-96 rounded-3xl overflow-hidden shadow-2xl bg-white p-4">
                 <img src="https://images.unsplash.com/photo-1615396899839-c99c14188f60?auto=format&fit=crop&q=80&w=800" alt="Beauty" className="w-full h-80 object-cover rounded-xl" />
                 <div className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-white px-4 py-2 rounded-full shadow-md font-bold text-sm flex gap-2 items-center w-max">
                    🔍 Search by skin tone <FaChevronDown />
                 </div>
             </div>
         </div>
         <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-[#c32f00] mb-6 shadow-sm">Search for an idea</h2>
            <p className="text-xl md:text-2xl text-[#c32f00] max-w-md font-medium mb-8">
              What do you want to try next? Think of something you're into—like "easy chicken dinner"—and see what you find.
            </p>
            <Link to="/explore" className="bg-[#c32f00] text-white px-6 py-3 rounded-full font-bold text-lg hover:bg-[#8f2100] transition-colors shadow-lg">
              Explore
            </Link>
         </div>
      </section>

      {/* -------------------- SECTION 3: SAVE -------------------- */}
      <section className="min-h-screen bg-[#daebfe] flex flex-col md:flex-row-reverse items-center justify-center py-20 px-4 sm:px-12 lg:px-32">
         <div className="flex-1 w-full flex flex-col items-center justify-center mb-10 md:mb-0 relative">
             <div className="w-80 h-[28rem] relative">
               <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover rounded-3xl shadow-xl" alt="Decor" />
               <h3 className="absolute bottom-6 left-6 text-white font-bold text-3xl drop-shadow-md">Fern future home</h3>
             </div>
         </div>
         <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-[#006b6c] mb-6">Save ideas you like</h2>
            <p className="text-xl md:text-2xl text-[#006b6c] max-w-md font-medium mb-8">
              Collect your favorites so you can get back to them later.
            </p>
            <Link to="/explore" className="bg-[#006b6c] text-white px-6 py-3 rounded-full font-bold text-lg hover:bg-[#004e4e] transition-colors shadow-lg">
              Explore
            </Link>
         </div>
      </section>

      {/* -------------------- SECTION 4: LOGIN / SIGNUP OVERLAY -------------------- */}
      <section className="min-h-screen relative flex items-center justify-center">
        {/* Background Masonry Grids Simulated */}
        <div className="absolute inset-0 z-0 bg-black overflow-hidden flex opacity-75">
             <div className="flex gap-4 w-full h-[150%] animate-pulse -mt-40 p-4">
               {/* 4 columns simulated */}
               {[0, 1, 2, 3].map((col) => (
                  <div key={col} className="flex-1 flex flex-col gap-4">
                     {[10, 20, 30, 40].map((item) => (
                         <div key={item} className={`w-full rounded-2xl bg-gray-800 h-${Math.floor(Math.random() * 40) + 40}`}>
                             <img src={`https://source.unsplash.com/random/400x${400 + Math.floor(Math.random() * 200)}?nature,food&sig=${col}${item}`} className="w-full h-full object-cover rounded-2xl opacity-60" alt="" />
                         </div>
                     ))}
                  </div>
               ))}
             </div>
        </div>

        {/* Auth Module overlay */}
        <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col md:flex-row items-center p-4">
          <div className="flex-1 text-center md:text-left mb-10 md:mb-0">
             <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tight leading-tight">
               Sign up to get your ideas
             </h1>
          </div>
          
          <div className="flex-1 flex justify-center md:justify-end w-full">
            <div className="bg-white rounded-[2rem] w-full max-w-md p-8 shadow-2xl flex flex-col items-center">
              <div className="mb-6 flex justify-center">
                 <FaPinterestLogo className="text-4xl text-[#E60023]" />
              </div>
              <h2 className="text-3xl font-bold mb-2 text-center text-gray-800">Welcome to Pinterest</h2>
              <p className="text-gray-500 mb-6 text-center text-sm">Find new ideas to try</p>

              <form className="w-full flex flex-col gap-4">
                <div>
                   <label className="text-sm ml-2 text-gray-600 block mb-1">Email</label>
                   <input type="email" placeholder="Email" className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl outline-none focus:border-gray-400 transition-colors" />
                </div>
                <div>
                   <label className="text-sm ml-2 text-gray-600 block mb-1">Password</label>
                   <input type="password" placeholder="Create a password" className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl outline-none focus:border-gray-400 transition-colors" />
                </div>
                <div>
                   <label className="text-sm ml-2 text-gray-600 block mb-1">Birthdate</label>
                   <input type="date" className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl outline-none focus:border-gray-400 transition-colors text-gray-500" />
                </div>

                <button className="w-full bg-[#E60023] text-white font-bold py-3 rounded-full mt-2 hover:bg-[#ad081b] transition-colors">
                  Continue
                </button>
                <div className="text-center font-bold text-sm my-1">OR</div>
                <button type="button" className="w-full border-2 border-gray-200 text-gray-700 font-bold py-3 rounded-full flex justify-center items-center gap-2 hover:bg-gray-50 transition-colors">
                  <FcGoogle className="text-xl" /> Continue with Google
                </button>

                <p className="text-xs text-gray-400 text-center px-4 mt-2 leading-relaxed">
                   By continuing, you agree to Pinterest's <br/> <Link to="#" className="font-bold hover:underline text-gray-600">Terms of Service</Link> and acknowledge you've read our <Link to="#" className="font-bold hover:underline text-gray-600">Privacy Policy</Link>.
                </p>
                <p className="text-center text-sm font-semibold mt-4 text-gray-600">
                  Already a member? <Link to="/login" className="text-black hover:underline group">Log In</Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------- FOOTER -------------------- */}
      <footer className="w-full bg-black text-white text-sm py-8 px-4 flex flex-wrap justify-between md:justify-center md:gap-20">
         <div className="flex flex-col gap-2">
            <span className="font-semibold text-lg">Pinterest Clone</span>
            <span className="text-gray-400">© 2026 Pinterest</span>
         </div>
         <div className="flex gap-16 md:gap-24 mt-6 md:mt-0">
            <div className="flex flex-col gap-2">
              <span className="font-bold mb-1">Get the app</span>
              <a href="#" className="hover:underline">iOS</a>
              <a href="#" className="hover:underline">Android</a>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-bold mb-1">Quick links</span>
              <a href="#" className="hover:underline">Explore</a>
              <a href="#" className="hover:underline">Shop</a>
              <a href="#" className="hover:underline">Users</a>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-bold mb-1">Policies</span>
              <a href="#" className="hover:underline">Terms of service</a>
              <a href="#" className="hover:underline">Privacy policy</a>
            </div>
         </div>
      </footer>
    </div>
  );
};

export default LandingPage;
