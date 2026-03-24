"use client";

import React from "react";
import Navbar from "../components/Navbar";
import AnimatedText from "../components/AnimatedText";
import LiveClock from "../components/LiveClock";
import Intro from "../components/Intro";

export default function ContactPage() {
  const textColor = "#3a3a3a";

  return (
    <main className="relative min-h-screen w-full bg-white flex flex-col overflow-hidden">
      <Intro />

      <Navbar isDarkSection={false} />

      <section className="grow flex flex-col justify-between p-8 md:p-16">
        <div className="grow flex flex-col items-center justify-center text-center">
          <p 
            className="space-mono-regular uppercase text-xs tracking-widest mb-4 opacity-60"
            style={{ color: textColor }}
          >
            Have a project in mind?
          </p>
          
          {/* FIX 1: Removed inline style for color. Used text-[#3a3a3a] class instead. */}
          <a
            href="mailto:Raffiluthfiansyah@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative text-6xl md:text-8xl lg:text-[10vw] font-[Neue75] uppercase transition-colors duration-500 text-[#3a3a3a] hover:text-[#4F6FFF]"
          >
            <AnimatedText 
              text="SAY HELLO" 
              isVisible={true} 
              delay={0} /* FIX 2: Set delay to 0 for instant start */
            />
          </a>
        </div>

        <div 
          className="grid grid-cols-1 md:grid-cols-3 w-full border-t pt-8 gap-8 items-end"
          style={{ borderColor: textColor }}
        >
          <div 
            className="text-left space-mono-regular uppercase text-xs flex flex-col gap-1"
            style={{ color: textColor }}
          >
            <div className="flex gap-2">
              <span className="opacity-50">Local Time:</span>
              <LiveClock />
            </div>
            <p><span className="opacity-50">Based in:</span> Indonesia</p>
          </div>

          <div className="flex justify-center gap-6 text-sm font-bold uppercase">
            {[
              { name: "Twitter", url: "https://x.com/RaPiePie" },
              { name: "Instagram", url: "https://www.instagram.com/lutfipakep/" },
              { name: "LinkedIn", url: "https://www.linkedin.com/in/ar-raffi-luthfiansyah-249360341/" }
            ].map((link) => (
              <a 
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                // FIX 3: Fixed these too just in case
                className="transition-colors duration-500 text-[#3a3a3a] hover:text-[#4F6FFF]"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div 
            className="text-right space-mono-regular uppercase text-[10px] md:text-xs opacity-60"
            style={{ color: textColor }}
          >
            <p>2026 Ar Raffi Luthfiansyah Hidayat</p>
          </div>
        </div>
      </section>
    </main>
  );
}