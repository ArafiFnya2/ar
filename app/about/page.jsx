"use client";

import { useState, useEffect, useRef } from "react";
import Navbar from "../components/Navbar";
import Intro from "../components/Intro";

export default function Home() {
  const [isDarkSection, setIsDarkSection] = useState(true); 
  
  const heroRef = useRef(null);
  const worksRef = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    const observerOptions = { threshold: 0.5 };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (entry.target.id === "hero" || entry.target.id === "works" || entry.target.id === "footer") {
            setIsDarkSection(true);
          } else {
            setIsDarkSection(false);
          }
        }
      });
    }, observerOptions);

    if (heroRef.current) observer.observe(heroRef.current);
    if (worksRef.current) observer.observe(worksRef.current);
    if (footerRef.current) observer.observe(footerRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="snap-start hide-scrollbar h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth bg-[#3a3a3a]">
      <Navbar isDarkSection={isDarkSection} />
      <Intro />
      
      <section 
        id="hero"
        ref={heroRef}
        className="snap-start h-screen w-full flex flex-col justify-center px-6 md:px-20 bg-[#3a3a3a]"
      >
        <div className="max-w-1400px mx-auto w-full">
        <h1 className="group text-white text-[55px] font-bold tracking-tight leading-[1.1] cursor-default transition-colors duration-700">
              I'm an <snap className="hover:text-[#4F6FFF] cursor-pointer duration-400">artist who paints using websites</snap>, i love creating <snap className="hover:text-[#4F6FFF] cursor-pointer duration-400">design that talks to the user</snap>, <snap className="hover:text-[#4F6FFF] cursor-pointer duration-400">websites that the user can feel.</snap> <snap className="hover:text-[#4F6FFF] cursor-pointer duration-400">design that talks to the user</snap>, <snap className="hover:text-[#4F6FFF] cursor-pointer duration-400">I use websites as a medium to turn ideas into interactive,</snap> <snap className="hover:text-[#4F6FFF] cursor-pointer duration-400">design that talks to the user</snap>, <snap className="hover:text-[#4F6FFF] cursor-pointer duration-400">living pieces on the web.</snap>
        </h1>

          <div className="flex justify-end mt-12 md:mt-20">
            <p className="text-white/60 max-w-md text-sm md:text-lg leading-relaxed font-light">
              "A man who works with his hands is a laborer; a man who works with his hands and his brain is a craftsman; but a man who works with his hands and his brain and his heart is an artist" - Marco Pierre White
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}