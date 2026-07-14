import { useState, useRef } from "react";

const AboutCircle = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const circleRef = useRef(null);
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    setPosition({ x: x * 0.2, y: y * 0.2 });
  };

  return (
    <section id="about" className="w-full h-screen relative overflow-hidden bg-white flex items-center sticky top-0 z-10">
      <div 
        ref={containerRef}
        className="container mx-auto px-12 md:px-24 lg:px-32 flex flex-col md:flex-row items-center gap-16 md:gap-24"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setPosition({ x: 0, y: 0 })}
      >
        {/* Left Side Text */}
        <div 
          className="md:w-1/2 flex-1 transition-transform duration-300 ease-out"
          style={{
            transform: `translate(${position.x * -0.5}px, ${position.y * -0.5}px)`
          }}
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
            Hi, I'm Nazmul
          </h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            A passionate full-stack developer focused on creating beautiful,
            interactive, and user-friendly web experiences. I love crafting
            digital products that make an impact.
          </p>
        </div>

        {/* Right Side Circle */}
        <div className="md:w-1/2 flex justify-center items-center flex-1">
          <div
            ref={circleRef}
            className="relative w-32 h-32 md:w-44 md:h-44 lg:w-52 lg:h-52 rounded-full overflow-hidden cursor-pointer transition-transform duration-300 ease-out"
            style={{
              transform: `translate(${position.x}px, ${position.y}px)`
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Base Circle */}
            <div className="absolute inset-0 bg-gray-200 rounded-full" />
            
            {/* Hover Layer - slides up */}
            <div
              className="absolute inset-0 rounded-full transition-all duration-500 ease-out"
              style={{
                backgroundColor: "#000000",
                transform: `translateY(${isHovered ? "0%" : "100%"})`,
              }}
            />

            {/* Text Layer */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <span className="text-lg md:text-xl font-bold transition-colors duration-500" style={{ color: isHovered ? "#ffffff" : "#000000" }}>
                ABOUT
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCircle;
