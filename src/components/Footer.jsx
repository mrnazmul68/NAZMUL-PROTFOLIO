import main from '../assets/main.png';
import { useState, useRef } from 'react';

const Footer = () => {
  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true,
      timeZoneName: 'short'
    });
  };

  const [isHovered, setIsHovered] = useState(false);
  const [circlePos, setCirclePos] = useState({ x: 0, y: 0 });
  const circleRef = useRef(null);

  const handleMouseMove = (e) => {
    if (circleRef.current) {
      const rect = circleRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.1;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.1;
      setCirclePos({ x, y });
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCirclePos({ x: 0, y: 0 });
  };

  return (
    <footer className="w-full min-h-screen bg-[#1e1e1e] relative flex flex-col items-center justify-start z-50 px-6 md:px-12 lg:px-20 xl:px-32 pt-8 md:pt-12">
      {/* Header */}
      <div className="w-full flex items-start justify-start mb-8 md:mb-12">
        <div className="flex flex-col">
          <div className="flex items-center gap-4 md:gap-6">
            <div className="w-12 h-12 md:w-16 lg:w-20 md:h-16 lg:h-20 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0">
              <img src={main} alt="Nazmul" className="w-full h-full object-cover rounded-full" />
            </div>
            <h1 className="text-[1.5rem] sm:text-[2rem] md:text-[2.75rem] lg:text-[4rem] xl:text-[5rem] font-medium text-white leading-[0.9]">
              Let’s work
            </h1>
          </div>
          <h1 className="text-[1.5rem] sm:text-[2rem] md:text-[2.75rem] lg:text-[4rem] xl:text-[5rem] font-medium text-white leading-[0.9] ml-16 md:ml-20 lg:ml-24 xl:ml-28">
            together
          </h1>
        </div>
      </div>

      {/* Divider & Circle */}
      <div className="w-full border-b border-gray-700 mb-8 md:mb-12 relative">
        <div className="absolute right-1/4 -top-16 md:-top-20 lg:-top-24 transform translate-x-1/2">
          <div 
            ref={circleRef}
            className="relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            onMouseMove={handleMouseMove}
          >
            <button 
              className="w-24 h-24 md:w-32 lg:w-40 xl:w-48 md:h-32 lg:h-40 xl:h-48 rounded-full overflow-hidden text-white font-semibold flex items-center justify-center text-xs md:text-sm lg:text-lg relative transition-transform duration-300"
              style={{ transform: `translate(${circlePos.x}px, ${circlePos.y}px)` }}
            >
              <div className="absolute inset-0 bg-blue-500"></div>
              <div 
                className="absolute inset-0 bg-blue-700 transition-transform duration-500"
                style={{ transform: `translateY(${isHovered ? '0%' : '100%'})` }}
              ></div>
              <span className="relative z-10">Get in touch</span>
            </button>
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="flex flex-col sm:flex-row gap-4 mb-24 md:mb-32 w-full justify-start">
        <button className="px-6 md:px-10 py-3 md:py-5 border border-gray-500 rounded-full text-white hover:bg-gray-800 transition text-sm md:text-lg">
          info@nazmulmazumdar.com
        </button>
        <button className="px-6 md:px-10 py-3 md:py-5 border border-gray-500 rounded-full text-white hover:bg-gray-800 transition text-sm md:text-lg">
          +1 234 567 890
        </button>
      </div>

      {/* Bottom Info */}
      <div className="w-full flex flex-col md:flex-row justify-between items-end mt-auto mb-8 md:mb-12 gap-8 md:gap-0">
        <div className="flex gap-12 md:gap-24 text-gray-400 text-xs md:text-sm">
          <div>
            <p className="uppercase tracking-widest mb-2">Version</p>
            <p className="text-white">2022 © Edition</p>
          </div>
          <div>
            <p className="uppercase tracking-widest mb-2">Local Time</p>
            <p className="text-white">{getCurrentTime()}</p>
          </div>
        </div>
        <div className="text-gray-400 text-xs md:text-sm">
          <p className="uppercase tracking-widest mb-2">Socials</p>
          <div className="flex flex-wrap gap-4 md:gap-6 text-white">
            <a href="#" className="hover:underline">Awwwards</a>
            <a href="#" className="hover:underline">Instagram</a>
            <a href="#" className="hover:underline">Twitter</a>
            <a href="#" className="hover:underline">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;