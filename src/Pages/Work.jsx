import { useRef, useEffect, useState } from "react";
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import img4 from "../assets/img4.png";

const Work = () => {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const targetProgress = useRef(0);
  const currentProgress = useRef(0);
  const rafId = useRef(null);

  const images = [img1, img2, img3, img4, img1, img2, img3, img4];

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      const progress = Math.max(0, Math.min(1,
        (viewportHeight - rect.top) / (viewportHeight + rect.height)
      ));

      targetProgress.current = progress;
    };

    const animate = () => {
      // smooth lerp towards target scroll progress
      currentProgress.current +=
        (targetProgress.current - currentProgress.current) * 0.08;

      setScrollProgress(currentProgress.current);
      rafId.current = requestAnimationFrame(animate);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  const x1 = scrollProgress * -1200;
  const x2 = scrollProgress * 1200 - 1200;

  return (
    <section
      ref={containerRef}
      className="w-full h-screen relative overflow-hidden bg-white z-40 flex flex-col justify-center gap-6 md:gap-10 lg:gap-14"
      style={{
        borderBottomLeftRadius: '4rem',
        borderBottomRightRadius: '4rem'
      }}
    >
      {/* Top Row - Right to Left */}
      <div className="w-full overflow-hidden z-20">
        <div className="flex gap-4 md:gap-6" style={{ transform: `translateX(${x1}px)` }}>
          {[...images, ...images].map((src, index) => (
            <div key={index} className="w-48 h-28 md:w-64 md:h-40 lg:w-80 lg:h-52 flex-shrink-0 rounded-lg overflow-hidden shadow-2xl border-2 border-gray-300">
              <img src={src} alt={`Work ${index}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Row - Left to Right */}
      <div className="w-full overflow-hidden z-10">
        <div className="flex gap-4 md:gap-6" style={{ transform: `translateX(${x2}px)` }}>
          {[...images, ...images].map((src, index) => (
            <div key={index} className="w-48 h-28 md:w-64 md:h-40 lg:w-80 lg:h-52 flex-shrink-0 rounded-lg overflow-hidden shadow-2xl border-2 border-gray-300">
              <img src={src} alt={`Work ${index}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;