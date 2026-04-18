import { useState } from "react";
import { FiDownload } from "react-icons/fi";
import { BsThreeDots } from "react-icons/bs";
import { HiOutlineExternalLink } from "react-icons/hi";

// Dummy pins mimicking the screenshot's variety
const PINS = [
  { id: 1, img: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&q=80&w=600", title: "Where Money Grows", height: "h-[450px]" },
  { id: 2, img: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&q=80&w=600", title: "Nature Mountain", height: "h-[600px]" },
  { id: 3, img: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=600", title: "Georgia Travel", height: "h-[400px]" },
  { id: 4, img: "https://images.unsplash.com/photo-1503376713246-8806a6c221b0?auto=format&fit=crop&q=80&w=600", title: "Porsche GT3", height: "h-[350px]" },
  { id: 5, img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600", title: "Tech Chip", height: "h-[500px]" },
  { id: 6, img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600", title: "Beach Arch", height: "h-[480px]" },
  { id: 7, img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=600", title: "App UI", height: "h-[320px]" },
  { id: 8, img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=600", title: "Study Desk", height: "h-[380px]" },
  { id: 9, img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=600", title: "ChatGPT prompt", height: "h-[300px]" },
  { id: 10, img: "https://images.unsplash.com/photo-1449247738240-3bd8e5033181?auto=format&fit=crop&q=80&w=600", title: "Wall lights", height: "h-[450px]" },
];

const Home = () => {
  return (
    <div className="w-full">
      {/* Masonry Layout Container */}
      {/* CSS columns: breaks pins into columns automatically, space-y handles vertical spacing inside column */}
      <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 w-full pt-4">
        
        {PINS.map((pin) => (
          <div key={pin.id} className="mb-4 break-inside-avoid group cursor-zoom-in relative rounded-2xl overflow-hidden">
             
             {/* The Image */}
             <div className={`w-full ${pin.height}`}>
               <img src={pin.img} alt={pin.title} className="w-full h-full object-cover" />
             </div>
             
             {/* Hover Overlay */}
             <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-between p-3">
                {/* Top Section */}
                <div className="flex justify-between items-start">
                   <div className="text-white text-sm font-semibold truncate bg-transparent max-w-[50%] mt-2 ml-1">
                      {pin.title}
                   </div>
                   <button className="bg-[#E60023] hover:bg-[#ad081b] text-white font-bold py-3 px-5 rounded-full z-10 transition-colors shadow">
                      Save
                   </button>
                </div>

                {/* Bottom Section */}
                <div className="flex justify-between items-end">
                   {/* Link preview pill */}
                   <a href="#" className="bg-white hover:bg-gray-100 bg-opacity-90 rounded-full px-3 py-2 flex items-center gap-1 text-xs font-bold text-gray-800 transition-colors shadow">
                      <HiOutlineExternalLink className="text-sm" />
                      google.com
                   </a>

                   <div className="flex gap-2">
                     <button className="w-8 h-8 bg-white hover:bg-gray-100 bg-opacity-90 rounded-full flex items-center justify-center transition-colors shadow">
                        <FiDownload className="text-gray-800 text-sm font-bold" />
                     </button>
                     <button className="w-8 h-8 bg-white hover:bg-gray-100 bg-opacity-90 rounded-full flex items-center justify-center transition-colors shadow">
                        <BsThreeDots className="text-gray-800 text-sm font-bold" />
                     </button>
                   </div>
                </div>
             </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default Home;
