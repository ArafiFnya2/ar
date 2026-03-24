"use client";

import { useState, useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import Card from "./components/Card";
import LiveClock from "./components/LiveClock"
import AnimatedText from "./components/AnimatedText";
import Intro from "./components/Intro";

function App() {
  const [worksVisible, setWorksVisible] = useState(false);
  const worksRef = useRef(null);
  
  const [footerVisible, setFooterVisible] = useState(false);
  const footerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target.id === "works") {
            setWorksVisible(entry.isIntersecting);
          }
          if (entry.target.id === "footer") {
            setFooterVisible(entry.isIntersecting);
          }
        });
      },
      { threshold: 0.5 } 
    );

    if (worksRef.current) observer.observe(worksRef.current);
    if (footerRef.current) observer.observe(footerRef.current);

    return () => {
      observer.disconnect();
    };
  }, []);
  const isDarkSection = worksVisible;
  return (
    <div className="snap-start hide-scrollbar h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth">
      <Navbar isDarkSection={isDarkSection} />
      <Intro/>
      <section className="snap-start h-screen w-full sticky z-0 flex flex-col md:justify-center bg-white">
        <div className="portfolio-container">
          <div className="flex flex-col md:justify-center">
            <div className="flex flex-col md:flex-row gap-4 md:gap-8 -mb-5 ">
              <img
                src="/assets/Logo.png"
                alt="AR Logo"
                className="logo-header mr-120 -mb-6"
              />
            </div>
            <h2 className="text-[#3A3A3A] font-medium flex flex-row self-end">
              This website works best in dekstop
            </h2>
            <img
              src="/assets/Rapie.png"
              alt="Profile"
              className="profile-image mx-auto"
            />
            <p className="text-[#3A3A3A] font-medium flex flex-row self-start">
                More than just a full-stack developer
            </p>
            <div className="flex gap-1 ml-80 -mt-5">
              <a
                href="https://mail.google.com/mail/u/0/?fs=1&to=Raffiluthfiansyah@gmail.com&tf=cm"
                target="_blank"
                className="social-icon"
                aria-label="Gmail"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#ffff">
                  <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/ar-raffi-luthfiansyah-249360341/"
                target="_blank"
                className="social-icon"
                aria-label="LinkedIn"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#ffff ">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.424-.103.249-.129.597-.129.945v5.436h-3.555V9h3.555v1.346h.051c.469-.707 1.612-1.451 3.318-1.451 3.291 0 3.904 2.164 3.904 4.981v6.576zM5.337 7.433c-1.144 0-2.063-.931-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.134-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
       className="snap-start h-screen w-full sticky z-10 flex flex-col justify-center  bg-[#3a3a3a]" 
      ref={worksRef} 
      id="works"
       style={{ backgroundColor: isDarkSection }}>
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-[Neue75] mb-8 text-white">
              RECENT WORKS
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pb-2 text-[#3a3a3a]">
            <Card
              image="/assets/Works 1.jpg"
              title="VERITAS"
              description="School Website Template"
              link={"https://veritas-international-school.netlify.app/"}
            />
            <Card
              image="/assets/Works.jpg"
              title="WEATHER APP"
              description="International Weather app"
              link={"https://arraffiweather.netlify.app/"}
            />
          </div>
        </div>
      </section>
     <section
  ref={footerRef}
  id="footer"
  className="snap-start min-h-screen w-full flex flex-col transition-colors duration-1000 p-8 md:p-16"
  style={{ backgroundColor: footerVisible ? "#ffffff" : "#3a3a3a" }}
>
  <div className="grow flex flex-col items-center justify-center text-center">
    <p 
      className="space-mono-regular uppercase text-xs tracking-widest mb-4 opacity-60 transition-colors duration-1000"
      style={{ color: footerVisible ? "#3a3a3a" : "#ffffff" }}
    >
      Have a project in mind?
    </p>
    <a
      href="https://mail.google.com/mail/u/0/?fs=1&to=Raffiluthfiansyah@gmail.com&tf=cm"
      target="/blank"
      className="text-[#3a3a3a] group text-6xl md:text-8xl lg:text-[10vw] font-[Neue75] transition-colors duration-1000 hover:text-[#4F6FFF] uppercase"
    >
     <AnimatedText 
      text="SAY HELLO" 
      isVisible={footerVisible} 
      delay={5 + 10} 
    />
    </a>
  </div>

  <div 
    className="grid grid-cols-1 md:grid-cols-3 w-full border-t pt-8 gap-8 items-end transition-colors duration-1000"
    style={{ borderColor: footerVisible ? "#3a3a3a" : "#ffffff" }}
  >
    <div 
      className="text-left space-mono-regular uppercase text-xs flex flex-col gap-1"
      style={{ color: footerVisible ? "#3a3a3a" : "#ffffff" }}
    >
      <div className="flex gap-2">
        <span className="opacity-50">Local Time:</span>
        <LiveClock />
      </div>
      <p><span className="opacity-50">Based in:</span> Indonesia</p>
    </div>

    <div className="flex justify-center gap-6 text-sm font-bold uppercase">
      <a 
      target="_blank"
        href="https://x.com/RaPiePie" 
        className="text-[#3a3a3a] transition-colors duration-500 hover:text-[#4F6FFF]"
      >
        Twitter
      </a>
      <a 
      target="_blank"
        href="https://www.instagram.com/lutfipakep/" 
        className="text-[#3a3a3a] hover:text-[#4F6FFF] transition-colors duration-500 "
      >
       Instagram
      </a>
      <a 
      target="_blank"
        href="https://www.linkedin.com/in/ar-raffi-luthfiansyah-249360341/" 
        className="text-[#3a3a3a] transition-colors duration-500 hover:text-[#4F6FFF]"
      >
       LINKEDIN
      </a>
    </div>

    <div 
      className="text-right space-mono-regular uppercase text-[10px] md:text-xs opacity-60"
      style={{ color: footerVisible ? "#3a3a3a" : "#ffffff" }}
    >
      <p>2026 Ar Raffi Luthfiansyah Hidayat</p>
    </div>
  </div>
</section>
    </div>
  );
}

export default App;
