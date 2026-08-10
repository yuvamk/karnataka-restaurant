"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // 20% -> start stroke drawing
    const drawTimer = setTimeout(() => setStep(1), 300);
    // 50% -> logo fill / gold glow appears
    const fillTimer = setTimeout(() => setStep(2), 850);
    // 70% -> text fades in
    const textTimer = setTimeout(() => setStep(3), 1300);
    // 100% -> start opening exit transition
    const exitTimer = setTimeout(() => {
      setIsVisible(false);
    }, 2000);

    return () => {
      clearTimeout(drawTimer);
      clearTimeout(fillTimer);
      clearTimeout(textTimer);
      clearTimeout(exitTimer);
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {isVisible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ 
            y: "-100%",
            transition: { duration: 0.85, ease: [0.77, 0, 0.18, 1] } 
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#64152F] overflow-hidden"
        >
          {/* Subtle spinning background ornament */}
          <div className="absolute w-[600px] h-[600px] opacity-[0.03] pointer-events-none select-none">
            <svg viewBox="0 0 200 200" className="w-full h-full animate-[spin_60s_linear_infinite]">
              <circle cx="100" cy="100" r="80" stroke="#C9A24A" strokeWidth="1" fill="none" strokeDasharray="5 5" />
              <circle cx="100" cy="100" r="60" stroke="#C9A24A" strokeWidth="0.5" fill="none" />
              <polygon points="100,20 180,100 100,180 20,100" stroke="#C9A24A" strokeWidth="0.5" fill="none" />
              <polygon points="100,30 170,100 100,170 30,100" stroke="#C9A24A" strokeWidth="0.5" fill="none" opacity="0.5" />
            </svg>
          </div>

          <div className="relative z-10 flex flex-col items-center">
            {/* SVG Logo - Gopuram / Temple Tower with Lotus */}
            <svg
              width="120"
              height="120"
              viewBox="0 0 100 100"
              className="mb-8"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Gopuram / Arch outline (draw-in effect) */}
              <motion.path
                d="M 15 85 L 15 75 Q 15 50 50 50 Q 85 50 85 75 L 85 85 Z"
                fill="none"
                stroke="#C9A24A"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: step >= 1 ? 1 : 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              />
              <motion.path
                d="M 25 85 L 25 80 L 75 80 L 75 85 M 35 80 L 35 65 L 65 65 L 65 80 M 45 65 L 45 55 L 55 55 L 55 65"
                fill="none"
                stroke="#C9A24A"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: step >= 1 ? 1 : 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeInOut" }}
              />
              <motion.path
                d="M 50 5 L 40 25 L 60 25 Z"
                fill="none"
                stroke="#C9A24A"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: step >= 1 ? 1 : 0 }}
                transition={{ duration: 0.6, delay: 0.4, ease: "easeInOut" }}
              />
              
              {/* Inner Lotus (fills after stroke drawing completes) */}
              <motion.path
                d="M 50 78 C 42 70 38 60 50 48 C 62 60 58 70 50 78 Z"
                fill="#C9A24A"
                stroke="#E0BD62"
                strokeWidth="0.5"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: step >= 2 ? 0.95 : 0, scale: step >= 2 ? 1 : 0.5 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
              <motion.path
                d="M 50 78 C 34 76 34 64 46 56 C 42 66 46 72 50 78 Z"
                fill="#C9A24A"
                stroke="#E0BD62"
                strokeWidth="0.5"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: step >= 2 ? 0.85 : 0, scale: step >= 2 ? 1 : 0.5 }}
                transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              />
              <motion.path
                d="M 50 78 C 66 76 66 64 54 56 C 58 66 54 72 50 78 Z"
                fill="#C9A24A"
                stroke="#E0BD62"
                strokeWidth="0.5"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: step >= 2 ? 0.85 : 0, scale: step >= 2 ? 1 : 0.5 }}
                transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              />
            </svg>

            {/* Restaurant Name */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 10 }}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-5xl font-bold tracking-[0.25em] text-[#FFF5D6] mb-2 font-serif-karnataka text-center"
            >
              KARNATAKA
            </motion.h1>

            {/* Subtitle list */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: step >= 3 ? 0.75 : 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[10px] sm:text-xs tracking-[0.3em] text-[#E0BD62] font-semibold text-center uppercase"
            >
              SOUTH INDIAN • NORTH INDIAN • CHINESE
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
