"use client";

import React, { useEffect, useState } from "react";

const Intro = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Component removal timer
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-100 flex flex-col pointer-events-none overflow-hidden">
      <style>{`
        @keyframes swipeRight {
          0% { 
            transform: translateX(0); 
          }
          100% { 
            transform: translateX(100%); 
          }
        }
      `}</style>

      {[0, 1, 2, 3, 4].map((i) => {
        // Bottom-to-top stagger: Bottom (4) moves first
        const delay = (4 - i) * 0.1; 
        
        // Slightly varied duration for a "weighted" feel
        const duration = 1.0 + (4 - i) * 0.1;

        return (
          <div
            key={i}
            className="w-full h-1/5 bg-[#3a3a3a]"
            style={{
              animation: `swipeRight ${duration}s cubic-bezier(0.77, 0, 0.175, 1) forwards`,
              animationDelay: `${delay}s`,
              marginBottom: "-1px" 
            }}
          />
        );
      })}
    </div>
  );
};

export default Intro;