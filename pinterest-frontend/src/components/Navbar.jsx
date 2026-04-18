import { Link } from "react-router-dom";
import { FaPinterest as FaPinterestLogo } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-4 sm:px-8 py-4 bg-white sticky top-0 z-50">
      {/* Left side */}
      <div className="flex items-center gap-4">
        <Link to="/" className="flex items-center gap-1 text-[#E60023]">
          <FaPinterestLogo className="text-3xl" />
          <span className="text-xl font-bold tracking-tight hidden sm:block">Pinterest</span>
        </Link>
        <div className="hidden md:flex ml-4 gap-4 font-semibold text-gray-800">
          <Link to="#" className="hover:bg-gray-100 px-3 py-2 rounded-full cursor-pointer">Explore</Link>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4 sm:gap-6 font-semibold text-gray-800 text-sm sm:text-base">
        <div className="hidden lg:flex gap-6 items-center">
          <Link to="#" className="hover:underline">About</Link>
          <Link to="#" className="hover:underline">Businesses</Link>
          <Link to="#" className="hover:underline">Create</Link>
          <Link to="#" className="hover:underline">News</Link>
        </div>
        
        <div className="flex items-center gap-2">
          <Link to="/login" className="bg-[#E60023] hover:bg-[#ad081b] text-white px-4 py-2 rounded-full font-bold transition-colors">
            Log in
          </Link>
          <Link to="/register" className="bg-gray-200 hover:bg-gray-300 text-black px-4 py-2 rounded-full font-bold transition-colors">
            Sign up
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
