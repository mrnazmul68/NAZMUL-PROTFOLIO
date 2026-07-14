import React from "react";
import { useScroll, useTransform } from "framer-motion";

const InfinityCarousel = () => {
  const { scrollYProgress } = useScroll();

  // 🔥 only control SPEED (not position)
  const speed = useTransform(scrollYProgress, [0, 1], [1, 2]);

  return (
    <div className="w-full h-screen bg-black flex flex-col items-center justify-center gap-10 z-5">

      {/* TOP */}
      <div className="overflow-hidden">
        <div
          className="marquee left text-5xl uppercase opacity-90 md:text-7xl font-bold text-white gap-10"
          style={{
            animationDuration: "20s",
          }}
        >
          <span className="pr-10">Full Stack Developer • MERN Stack • Problem Solver • Clean Code •</span>
          <span className="pr-10">Full Stack Developer • MERN Stack • Problem Solver • Clean Code •</span>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="overflow-hidden">
        <div
          className="marquee right text-5xl uppercase opacity-90 md:text-7xl font-bold text-white gap-10"
          style={{
            animationDuration: "15s",
          }}
        >
          <span className="pr-10">JavaScript • React • Node.js • MongoDB • Express • REST API •</span>
          <span className="pr-10">JavaScript • React • Node.js • MongoDB • Express • REST API •</span>
        </div>
      </div>

    </div>
  );
};

export default InfinityCarousel;