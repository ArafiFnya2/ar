"use client";

import { useRef, useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Card from "../components/Card"; 
import Intro from "../components/Intro";

export default function WorksPage() {
  const [worksVisible, setWorksVisible] = useState(true); 
  const worksRef = useRef(null);

  const isDarkSection = worksVisible; 

  return (
    <div className="snap-start hide-scrollbar h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth">
      <Navbar isDarkSection={isDarkSection} />
      <Intro/>
      <section
        ref={worksRef}
        id="works"
        className="snap-start min-h-screen w-full flex flex-col justify-center bg-[#3a3a3a]"
      >
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-[Neue75] mb-8 text-white">
            WORKS
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pb-2 text-[#3a3a3a]">
            <Card
              image="/assets/Works 1.jpg"
              title="VERITAS"
              description="School Website Template"
              link="https://veritas-international-school.netlify.app/"
            />
            <Card
              image="/assets/Works.jpg"
              title="WEATHER APP"
              description="International Weather app"
              link="https://arraffiweather.netlify.app/"
            />
          </div>
        </div>
      </section>
          <section
        ref={worksRef}
        id="works"
        className="snap-start min-h-screen w-full flex flex-col justify-center bg-[#3a3a3a]"
      >
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pb-2 text-[#3a3a3a]">
            <Card
              image="/assets/Works2.jpg"
              title="FUNFINITY"
              description="Kindergarten school"
              link="https://funfinityfunschool.netlify.app/"
            />
            <Card
              image="/assets/Works3.jpg"
              title="TICTACTOE"
              description="Simple And Fun Game"
              link="https://arraffi-club-13.netlify.app/"
            />
          </div>
        </div>
      </section>
    </div>
  );
}