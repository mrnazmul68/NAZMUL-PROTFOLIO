import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import Lenis from "lenis";
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import img4 from "../assets/img4.png";
import main from "../assets/main.png";
import InfinityCarousel from "./InfinityCarousel";
import WhatIOffer from "../Pages/WhatIOffer";
import Work from "../Pages/Work";
import AboutCircle from "./AboutCircle";
import Footer from "./Footer";

// Register Plugins
gsap.registerPlugin(CustomEase, ScrollTrigger);

const Home = () => {
  const containerRef = useRef(null);
  const counterRef = useRef(null);
  const heroSectionRef = useRef(null);
  const navbarRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [showNavbar, setShowNavbar] = useState(false);
  const [animationFinished, setAnimationFinished] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!animationFinished) return;

      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 0);

      if (currentScrollY > lastScrollY.current) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [animationFinished]);

  useEffect(() => {
    CustomEase.create("hop", "0.85, 0, 0.15, 1");

    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 2.0, // Longer duration for even more inertia
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Inertial easing
      smoothWheel: true,
      smoothTouch: true,
      wheelMultiplier: 1.2, // A bit more wheel sensitivity
    });

    // Connect GSAP ScrollTrigger to Lenis
    lenis.on("scroll", ScrollTrigger.update);

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    let ctx = gsap.context(() => {
      const counter = { value: 0 };

      const counterTl = gsap.timeline({ delay: 0.5 });
      const overlayTextTl = gsap.timeline({ delay: 0.75 });
      const revealTl = gsap.timeline({
        delay: 0.5,
        onComplete: () => {
          setAnimationFinished(true);
          setShowNavbar(true);

          // Change colors to black background and white text
          gsap.to(heroSectionRef.current, {
            backgroundColor: "#000000",
            duration: 1,
            ease: "power2.inOut",
          });
          gsap.to(".hero-header-word", {
            color: "#ffffff",
            duration: 1,
            ease: "power2.inOut",
          });
          gsap.to(".nav-link", {
            color: "#ffffff",
            duration: 1,
            ease: "power2.inOut",
          });

          // Initialize ScrollTrigger animation AFTER the reveal animation is complete
          const scrollTl = gsap.timeline({
            scrollTrigger: {
              trigger: ".hero-section",
              start: "top top",
              end: "+=150%",
              scrub: 1,
              pin: true,
            },
          });

          scrollTl
            .to(".hero-img", {
              scale: 4,
              duration: 2,
              ease: "power2.inOut",
            })
            .to(
              ".hero-header-word",
              {
                y: "-100vh",
                opacity: 0,
                duration: 1.5,
                stagger: 0.05,
                ease: "power2.inOut",
              },
              "<"
            )
            .to(
              ".hero-overlay",
              {
                filter: "blur(20px)",
                duration: 1,
              },
              "<+=0.5"
            )
            .to(
              ".hero-images",
              {
                filter: "blur(20px)",
                duration: 1,
              },
              "<"
            );
        },
      });

      counterTl.to(counter, {
        value: 100,
        duration: 5,
        ease: "power2.out",
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = Math.floor(counter.value);
          }
        },
      });

      overlayTextTl
        .to(".overlay-text", {
          y: "0",
          duration: 0.75,
          ease: "hop",
        })
        .to(".overlay-text", {
          y: "-2rem",
          duration: 0.75,
          ease: "hop",
          delay: 0.75,
        })
        .to(".overlay-text", {
          y: "-4rem",
          duration: 0.75,
          ease: "hop",
          delay: 0.75,
        })
        .to(".overlay-text", {
          y: "-6rem",
          duration: 0.75,
          ease: "hop",
          delay: 1,
        });

      revealTl
        .to(".img", {
          y: 0,
          opacity: 1,
          stagger: 0.05,
          duration: 1,
          ease: "hop",
        })
        .to(".hero-images", {
          gap: "0.75vw",
          duration: 1,
          delay: 0.5,
          ease: "hop",
        })
        .to(".img", { scale: 1, duration: 1, ease: "hop" }, "<")
        .to(".img:not(.hero-img)", {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
          duration: 1,
          stagger: 0.1,
          ease: "hop",
        })
        .to(".hero-img", { scale: 2, duration: 1, ease: "hop" })
        .to(".hero-overlay", {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
          duration: 1,
          ease: "hop",
        })
        .to(
          ".hero-header-word",
          { y: 0, duration: 0.75, stagger: 0.1, ease: "power3.out" },
          "-=0.5"
        );
    }, containerRef);

    return () => {
      ctx.revert();
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {/* Unified Responsive Minimalist Navigation */}
      <div
        ref={navbarRef}
        className={`fixed left-4 right-4 md:left-8 md:right-8 flex justify-between items-start z-50 transition-all duration-500 ${
          showNavbar ? "top-4 md:top-8" : "-top-32"
        }`}
      >
        <a
          href="#home"
          className="nav-link text-black uppercase text-xs sm:text-sm md:text-base font-bold tracking-widest hover:opacity-60 transition-opacity duration-300 whitespace-nowrap"
        >
          Nazmul
        </a>
        <div className="flex flex-col items-end gap-1 sm:gap-1.5 md:gap-2">
          {["skills", "projects", "contact", "about"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="nav-link text-black uppercase text-[10px] sm:text-xs md:text-sm font-semibold tracking-widest hover:opacity-60 transition-opacity duration-300 text-right"
            >
              {item}
            </a>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <section
        ref={heroSectionRef}
        className="hero-section relative w-full h-screen overflow-hidden bg-white"
      >
        <div className="hero-overlay absolute top-0 left-0 w-full h-screen bg-[#262626] [clip-path:polygon(0%_0%,100%_0%,100%_100%,0%_100%)] will-change-[clip-path] z-10">
          <div className="absolute right-4 bottom-4 lg:right-8 lg:bottom-8 text-white">
            <h1 ref={counterRef} className="text-[4rem] font-medium">
              0
            </h1>
          </div>

          <div className="absolute top-10% lg:top-10% left-4 lg:top-8 lg:left-8 h-8 overflow-hidden">
            <div className="overlay-text flex flex-col translate-y-8 will-change-transform">
              <p className="text-white h-8 flex items-center uppercase text-[0.9rem] font-medium">
                Structure
              </p>
              <p className="text-white h-8 flex items-center uppercase text-[0.9rem] font-medium">
                Design Identity
              </p>
              <p className="text-white h-8 flex items-center uppercase text-[0.9rem] font-medium">
                Welcome
              </p>
            </div>
          </div>
        </div>

        <div className="hero-images absolute top-[40%] md:top-1/2 -translate-y-1/2 w-full px-4 md:px-8 flex justify-center gap-[2.5vw] lg:gap-[10vw] will-change-[gap] z-20 pointer-events-none">
          {[img1, img2, main, img4, img3].map((src, index) => {
            const isMain = index === 2;
            return (
              <div
                key={index}
                className={`img ${
                  isMain ? "hero-img" : ""
                } w-[30vw] md:w-[20vw] lg:w-[10vw] aspect-[5/7] translate-y-1/2 scale-50 opacity-0 [clip-path:polygon(0%_0%,100%_0%,100%_100%,0%_100%)] will-change-[opacity,transform,clip-path]`}
              >
                <img
                  src={src}
                  alt={`Hero ${index}`}
                  className="w-full h-full object-cover"
                />
              </div>
            );
          })}
        </div>

        <div className="absolute top-[57%] md:top-[60%] -translate-y-1/2 bottom-[25vh] md:bottom-[12vh] w-full z-0 px-4 md:px-8 pointer-events-none ">
          <h1 className="uppercase text-center text-[15vw] md:text-[12vw] font-medium leading-[0.85]">
            {"Nazmul Mazumdar".split(" ").map((word, i) => (
              <span key={i} className="inline-block overflow-hidden">
                <span className="hero-header-word inline-block translate-y-full will-change-transform">
                  {word}
                </span>
                {i !== 1 && "\u00A0"}
              </span>
            ))}
          </h1>
        </div>
      </section>
      <InfinityCarousel />
      <AboutCircle />
      <WhatIOffer />
      <Work />
      <Footer />
    </div>
  );
};

export default Home;
