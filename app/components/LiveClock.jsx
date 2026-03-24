"use client";

import { useState, useEffect } from "react"

const LiveClock = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString([], { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit', 
        hour12: false 
      }));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <span>{time}</span>;
};

export default LiveClock;