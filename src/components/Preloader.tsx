"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isExpanding, setIsExpanding] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 15) + 5;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        
        // After loading bar hits 100%, wait a bit then start expanding upwards
        setTimeout(() => setIsExpanding(true), 150); 
        
        // After expanding finishes, mark as finished to trigger exit animation
        setTimeout(() => setIsFinished(true), 550); 
      }
      setProgress(currentProgress);
    }, 80); // Speed up overall fake loading from 120ms to 80ms

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!isFinished && (
        <motion.div
          key="preloader"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed inset-0 z-50 bg-black text-white overflow-hidden"
        >
          {/* Centered Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 translate-y-[-5vh]">
            <h1 
              className="uppercase leading-[0.8] text-white font-black tracking-tighter"
              style={{ fontSize: "16vw" }}
            >
              LOADING
            </h1>
            <p className="mt-6 text-xs md:text-sm tracking-[0.4em] font-light text-zinc-400 uppercase">
              {progress}%
            </p>
          </div>

          {/* Background trace of the loading bar */}
          <div className="absolute bottom-0 w-full bg-gray-800 z-0 h-2" />

          {/* The Expanding Green Bar */}
          <div className="absolute bottom-0 left-0 w-full h-full flex items-end z-20 pointer-events-none">
            <motion.div
              className="bg-[var(--color-bottle-green)] shadow-[0_-5px_25px_rgba(0,106,78,0.5)]"
              initial={{ width: "0%", height: "8px" }}
              animate={{ 
                width: isExpanding ? "100%" : `${progress}%`,
                height: isExpanding ? "100vh" : "8px" 
              }}
              transition={{ 
                width: { duration: 0.2, ease: "easeOut" },
                height: { duration: 0.4, ease: "easeOut" }
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
