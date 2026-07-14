import React, { useState, useEffect, useRef } from "react";
import image1 from "../assets/pro1.jpeg";
import image2 from "../assets/pro2.jpeg";
import image3 from "../assets/pro3.jpeg";
import image4 from "../assets/pro4.jpeg";

const items = [
  {
    title: "MERN Stack",
    detail:
      "Full-stack development with MongoDB, Express, React & Node.js — end-to-end.",
    img: image1,
  },
  {
    title: "REST API Development",
    detail:
      "Scalable, secure RESTful APIs with proper auth, validation & documentation.",
    img: image2,
  },
  {
    title: "Authentication",
    detail:
      "JWT, OAuth2, session management & role-based access control built right.",
    img: image3,
  },
  {
    title: "Responsive UI with React & Tailwind CSS",
    detail:
      "Pixel-perfect, mobile-first interfaces that look great on every screen size.",
    img: image4,
  },
  {
    title: "Smooth Animations",
    detail:
      "Framer Motion & CSS animations that elevate UX without sacrificing performance.",
    img: image1,
  },
];

const ChevronDown = ({ open }) => (
  <svg
    className={`w-[22px] h-[22px] flex-shrink-0 transition-transform duration-300 ${
      open ? "rotate-180" : "rotate-0"
    }`}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const WhatIOffer = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [mobileOpenIndex, setMobileOpenIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  // cursor-following image position
  const [imageTop, setImageTop] = useState(
    typeof window !== "undefined" ? window.innerHeight / 2 : 0
  );

  const rowRefs = useRef([]);

  // responsive check
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // desktop: image follows cursor — no delay, no transition on position
  useEffect(() => {
    if (isMobile) return;
    const onMouseMove = (e) => {
      const imgH = window.innerHeight * 0.76; // matches h-[76vh]
      const clamped = Math.min(
        Math.max(e.clientY - imgH / 2, 0),
        window.innerHeight - imgH
      );
      setImageTop(clamped);
    };
    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, [isMobile]);

  // mobile: open the row closest to screen center while scrolling
  useEffect(() => {
    if (!isMobile) return;
    const onScroll = () => {
      const midY = window.innerHeight / 2;
      let closest = null;
      let closestDist = Infinity;
      rowRefs.current.forEach((el, i) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const rowMid = rect.top + rect.height / 2;
        const dist = Math.abs(rowMid - midY);
        if (dist < closestDist) {
          closestDist = dist;
          closest = i;
        }
      });
      if (closest !== null) setMobileOpenIndex(closest);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [isMobile]);

  const toggleMobile = (i) =>
    setMobileOpenIndex((prev) => (prev === i ? null : i));

  return (
    <div className="bg-[rgb(251,242,236)] h-screen relative z-30">

      {/* ── Desktop floating image — follows cursor ── */}
      {!isMobile &&
        items.map((item, i) => (
          <div
            key={i}
            className="pointer-events-none fixed right-2 w-[36vw] h-[66vh] z-50"
            style={{
              top: `${imageTop}px`,
              // only opacity animates; position is instant
              opacity: hoveredIndex === i ? 1 : 0,
              transition: "opacity 0.4s ease-in-out",
            }}
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-full object-cover shadow-2xl rounded-l-md"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent" />
          </div>
        ))}

      {/* ── Header ── */}
      <h1 className="text-2xl pt-6 px-12 md:px-24 lg:px-32 pb-6">What I Offer</h1>

      {/* ── Rows ── */}
      {items.map((item, i) => {
        const isDesktopHovered = !isMobile && hoveredIndex === i;
        const isMobileOpen = isMobile && mobileOpenIndex === i;
        const isActive = isDesktopHovered || isMobileOpen;

        return (
          <div key={i} ref={(el) => (rowRefs.current[i] = el)}>

            {/* Row */}
            <div
              className={`relative px-12 md:px-24 lg:px-32 py-5 font-bold border-b border-t border-[#4846463e] overflow-hidden transition-all duration-[400ms] ease-in-out ${
                isMobile ? "cursor-pointer" : ""
              }`}
              style={{
                background: "linear-gradient(to right, #ff6a00 50%, #FBF2EC 50%)",
                backgroundSize: "200%",
                backgroundPosition: isActive ? "left" : "right",
              }}
              onMouseEnter={() => !isMobile && setHoveredIndex(i)}
              onMouseLeave={() => !isMobile && setHoveredIndex(null)}
              onClick={() => isMobile && toggleMobile(i)}
            >
              <div className="flex items-center justify-between">
                <h1
                  className={`text-[1.75rem] m-0 transition-opacity duration-300 ${
                    isActive ? "opacity-0" : "opacity-100"
                  }`}
                >
                  {item.title}
                </h1>

                {isMobile && (
                  <span
                    className={`transition-colors duration-300 ${
                      isMobileOpen ? "text-white" : "text-[#ff6a00]"
                    }`}
                  >
                    <ChevronDown open={isMobileOpen} />
                  </span>
                )}
              </div>

              {/* Detail overlay */}
              <p
                className={`absolute inset-0 flex items-center text-[1.1rem] text-white/90 m-0 transition-opacity duration-300 pointer-events-none ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  paddingLeft: "1.5rem",
                  paddingRight: isMobile ? "3.5rem" : "1.5rem",
                }}
              >
                {item.detail}
              </p>
            </div>

            {/* Mobile expandable image */}
            {isMobile && (
              <div
                className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                  isMobileOpen ? "max-h-[280px]" : "max-h-0"
                }`}
              >
                <div className="relative">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-[260px] object-cover block"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/65 to-transparent">
                    <p className="text-white text-sm font-semibold m-0">
                      {item.title}
                    </p>
                  </div>
                </div>
              </div>
            )}

          </div>
        );
      })}
    </div>
  );
};

export default WhatIOffer;