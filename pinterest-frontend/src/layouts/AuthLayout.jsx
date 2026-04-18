import { Outlet, Link } from "react-router-dom";
import { FaPinterest, FaHome, FaCompass, FaPlus, FaBell, FaCommentDots, FaCog } from "react-icons/fa";
import { BiSearch } from "react-icons/bi";
import { HiOutlineMicrophone } from "react-icons/hi";

const AuthLayout = () => {
  return (
    <div className="flex h-screen bg-white">
      {/* ---------------- SIDEBAR ---------------- */}
      <aside className="w-[72px] h-full flex flex-col items-center py-4 border-r border-gray-200 shrink-0 gap-6">
        <Link to="/home" className="text-[#E60023] text-3xl mb-2 hover:bg-gray-100 p-2 rounded-full cursor-pointer transition-colors">
          <FaPinterest />
        </Link>
        <div className="flex flex-col gap-6 w-full items-center text-gray-800 text-2xl">
          <Link to="/home" className="hover:bg-gray-100 p-3 rounded-full cursor-pointer transition-colors relative group">
            <FaHome className="text-black" />
          </Link>
          <Link to="#" className="hover:bg-gray-100 p-3 rounded-full cursor-pointer transition-colors">
             <FaCompass className="text-gray-600" />
          </Link>
          <div className="w-6 h-[1px] bg-gray-200"></div> {/* Divider */}
          <Link to="#" className="hover:bg-gray-100 p-3 rounded-full cursor-pointer transition-colors">
             <FaPlus className="text-gray-600" />
          </Link>
        </div>

        <div className="flex flex-col gap-6 w-full items-center text-gray-800 text-2xl mt-auto">
          <Link to="#" className="hover:bg-gray-100 p-3 rounded-full cursor-pointer transition-colors">
            <FaBell className="text-gray-600" />
          </Link>
          <Link to="#" className="hover:bg-gray-100 p-3 rounded-full cursor-pointer transition-colors">
            <FaCommentDots className="text-gray-600" />
          </Link>
          <Link to="#" className="hover:bg-gray-100 p-3 rounded-full cursor-pointer transition-colors">
             <FaCog className="text-gray-600" />
          </Link>
        </div>
      </aside>

      {/* ---------------- MAIN CONTENT AREA ---------------- */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* TOP NAVBAR */}
        <header className="h-[80px] w-full flex items-center px-4 bg-white z-10">
           <div className="flex-1 bg-[#e9e9e9] hover:bg-[#e1e1e1] rounded-full h-[48px] flex items-center px-4 transition-colors">
              <BiSearch className="text-gray-500 text-2xl mr-2" />
              <input 
                type="text" 
                placeholder="Search" 
                className="bg-transparent outline-none flex-1 font-medium text-gray-700 placeholder-gray-500"
              />
              <HiOutlineMicrophone className="text-gray-600 text-xl cursor-pointer hover:text-black hover:bg-gray-300 rounded-full w-8 h-8 p-1" />
           </div>
           
           <div className="ml-4 flex items-center gap-2 cursor-pointer">
              <div className="w-[32px] h-[32px] rounded-full overflow-hidden bg-gray-200">
                 <img src="https://source.unsplash.com/random/100x100?face" alt="User" className="w-full h-full object-cover" />
              </div>
              <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                 <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
           </div>
        </header>

        {/* FEED / CONTENT */}
        <main className="flex-1 overflow-y-auto px-4 pb-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AuthLayout;
