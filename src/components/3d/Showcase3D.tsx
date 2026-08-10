"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import { RestaurantImages } from "@/data/restaurant";
import { OrnamentalPattern } from "../visual/OrnamentalPattern";
import { GoldDivider } from "../visual/Decorative";

export const Showcase3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 1024px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    setIsMobile(mobileQuery.matches);
    setPrefersReducedMotion(motionQuery.matches);

    const handleChange = () => {
      setIsMobile(mobileQuery.matches);
      setPrefersReducedMotion(motionQuery.matches);
    };

    mobileQuery.addEventListener("change", handleChange);
    motionQuery.addEventListener("change", handleChange);

    return () => {
      mobileQuery.removeEventListener("change", handleChange);
      motionQuery.removeEventListener("change", handleChange);
    };
  }, []);

  // Track scroll progress of the entire container (200vh scroll height)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Create a spring-based eased progress for smooth inertia
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 24,
    restDelta: 0.001
  });

  // 1. Dosa Rotation (0–25%): Rotates 4 degrees (starts at -2deg floating, ends at 2deg)
  const dosaRotate = useTransform(smoothProgress, [0, 0.25], [-2, 2]);
  const dosaZ = useTransform(smoothProgress, [0, 0.25], [60, 80]); // floats slightly higher

  // 2. Chutney Bowls Entry (25–50%): Smooth slide-in from bottom-left
  const chutneyX = useTransform(smoothProgress, [0.25, 0.5], [-120, 0]);
  const chutneyY = useTransform(smoothProgress, [0.25, 0.5], [60, 0]);
  const chutneyOpacity = useTransform(smoothProgress, [0.25, 0.45], [0, 1]);
  const chutneyRotate = useTransform(smoothProgress, [0.25, 0.5], [-15, 0]);

  // 3. Sambar Bowl Entry (50–70%): Slides in from the opposite direction (top-right / bottom-right)
  const sambarX = useTransform(smoothProgress, [0.5, 0.7], [130, 0]);
  const sambarY = useTransform(smoothProgress, [0.5, 0.7], [80, 0]);
  const sambarOpacity = useTransform(smoothProgress, [0.5, 0.65], [0, 1]);
  const sambarRotate = useTransform(smoothProgress, [0.5, 0.7], [20, 0]);

  // 4. Coriander & Curry Leaves Float (70–100%): Gently float down from top with rotation
  const leavesY = useTransform(smoothProgress, [0.7, 1], [-40, 0]);
  const leavesOpacity = useTransform(smoothProgress, [0.7, 0.95], [0, 1]);
  const leavesRotate1 = useTransform(smoothProgress, [0.7, 1], [-45, 10]);
  const leavesRotate2 = useTransform(smoothProgress, [0.7, 1], [30, -5]);

  // General Text reveal
  const textOpacity = useTransform(smoothProgress, [0, 0.2], [0, 1]);
  const textY = useTransform(smoothProgress, [0, 0.2], [20, 0]);

  return (
    <div 
      ref={containerRef} 
      className="relative h-[220vh] bg-gradient-to-b from-[#3A201C] via-[#64152F] to-[#7C183A]"
    >
      {/* Sticky screen container */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden">
        
        {/* Decorative background vectors */}
        <div className="absolute inset-0 bg-[#FFF5D6] mix-blend-overlay opacity-10 pointer-events-none" />
        <OrnamentalPattern opacity={0.06} animate={false} />

        {/* Floating background thali outlines */}
        <div className="absolute w-[450px] sm:w-[600px] h-[450px] sm:h-[600px] border border-[#C9A24A]/10 rounded-full pointer-events-none select-none z-0" />

        {/* Sticky Headers */}
        <motion.div 
          style={{ 
            opacity: prefersReducedMotion ? 1 : textOpacity, 
            y: prefersReducedMotion ? 0 : textY 
          }}
          className="absolute top-24 z-30 text-center px-4"
        >
          <span className="text-xs sm:text-sm tracking-[0.25em] text-[#E0BD62] font-bold uppercase">
            A CINEMATIC PREPARATION
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl text-[#FFF5D6] font-bold mt-2">
            Crafted with Tradition
          </h2>
          <GoldDivider color="#E0BD62" className="opacity-80" />
          <p className="text-xs sm:text-sm text-[#F4E5B8] max-w-md mx-auto opacity-75">
            Scroll down to watch our signature Masala Dosa plate assemble piece-by-piece, from base thali to fresh garnishes.
          </p>
        </motion.div>

        {/* 3D Composition Stage */}
        <div 
          className="relative w-full max-w-xl aspect-square flex justify-center items-center mt-20"
          style={{ 
            perspective: isMobile ? "none" : "1200px", 
            transformStyle: isMobile ? "flat" : "preserve-3d" 
          }}
        >
          {/* Base Layer: The Traditional Brass Thali Plate */}
          <div
            className="absolute w-[280px] sm:w-[410px] aspect-square rounded-full border-4 border-[#C9A24A]/40 overflow-hidden shadow-2xl z-0"
            style={{ transform: isMobile ? "none" : "translateZ(0px)" }}
          >
            <Image
              src={RestaurantImages.hero.mainTable}
              alt="Base Brass Thali Plate"
              fill
              sizes="(max-width: 640px) 280px, 410px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/40 pointer-events-none" />
          </div>

          {/* Layer 1: Masala Dosa (floating and rotating 0-25%) */}
          <motion.div
            style={prefersReducedMotion ? {} : {
              rotate: dosaRotate,
              z: isMobile ? 10 : dosaZ
            }}
            className="absolute w-[230px] sm:w-[340px] aspect-square overflow-hidden rounded-2xl shadow-[0_12px_28px_rgba(0,0,0,0.35)] border border-[#C9A24A]/30 z-10"
          >
            <Image
              src={RestaurantImages.signatures[0].image} // Masala Dosa
              alt="Crispy Golden Dosa"
              fill
              sizes="(max-width: 640px) 230px, 340px"
              className="object-cover"
            />
          </motion.div>

          {/* Layer 2: Coconut & Tomato Chutney Bowls (enters 25-50% from left) */}
          <motion.div
            style={prefersReducedMotion ? {} : {
              x: isMobile ? 0 : chutneyX,
              y: isMobile ? 0 : chutneyY,
              opacity: chutneyOpacity,
              rotate: isMobile ? 0 : chutneyRotate,
              z: isMobile ? 20 : 130
            }}
            className="absolute left-6 sm:left-14 bottom-14 w-[75px] sm:w-[110px] aspect-square rounded-full border-2 border-[#C9A24A] overflow-hidden shadow-[0_8px_18px_rgba(0,0,0,0.45)] bg-[#64152F] z-20"
          >
            <Image
              src={RestaurantImages.signatures[2].image} // Idli Vada with chutney
              alt="Traditional Coconut Chutney"
              fill
              sizes="(max-width: 640px) 75px, 110px; "
              className="object-cover scale-150 -translate-x-1"
            />
            <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
              <span className="text-[8px] sm:text-[9px] font-bold text-[#FFF5D6] bg-black/60 px-1.5 py-0.5 rounded-full select-none uppercase tracking-wider">
                Chutney
              </span>
            </div>
          </motion.div>

          {/* Layer 3: Sambar Bowl (enters 50-70% from opposite right) */}
          <motion.div
            style={prefersReducedMotion ? {} : {
              x: isMobile ? 0 : sambarX,
              y: isMobile ? 0 : sambarY,
              opacity: sambarOpacity,
              rotate: isMobile ? 0 : sambarRotate,
              z: isMobile ? 30 : 160
            }}
            className="absolute right-6 sm:right-14 bottom-20 w-[85px] sm:w-[125px] aspect-square rounded-full border-2 border-[#C9A24A] overflow-hidden shadow-[0_8px_18px_rgba(0,0,0,0.45)] bg-[#64152F] z-30"
          >
            <Image
              src={RestaurantImages.signatures[2].image}
              alt="Tempered Lentil Sambar"
              fill
              sizes="(max-width: 640px) 85px, 125px"
              className="object-cover scale-150 translate-x-2"
            />
            <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
              <span className="text-[8px] sm:text-[9px] font-bold text-[#FFF5D6] bg-black/60 px-1.5 py-0.5 rounded-full select-none uppercase tracking-wider">
                Sambar
              </span>
            </div>
          </motion.div>

          {/* Layer 4a: Floating Coriander Leaf 1 (enters 70-100% from top-left) */}
          <motion.div
            style={prefersReducedMotion ? {} : {
              y: isMobile ? 0 : leavesY,
              opacity: leavesOpacity,
              rotate: isMobile ? 0 : leavesRotate1,
              z: isMobile ? 40 : 210
            }}
            className="absolute left-[30%] top-20 w-8 h-8 pointer-events-none select-none z-40"
          >
            {/* SVG Coriander/Curry Leaf representation */}
            <svg viewBox="0 0 24 24" fill="#4ade80" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
              <path d="M12 2C10 5 6 6 4 9C2 12 4 16 8 18C10 19 12 17 12 15C12 17 14 19 16 18C20 16 22 12 20 9C18 6 14 5 12 2Z" />
            </svg>
          </motion.div>

          {/* Layer 4b: Floating Curry Leaf 2 (enters 70-100% from top-right) */}
          <motion.div
            style={prefersReducedMotion ? {} : {
              y: isMobile ? 0 : leavesY,
              opacity: leavesOpacity,
              rotate: isMobile ? 0 : leavesRotate2,
              z: isMobile ? 40 : 230
            }}
            className="absolute right-[28%] top-28 w-6 h-6 pointer-events-none select-none z-40"
          >
            <svg viewBox="0 0 24 24" fill="#15803d" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
              <path d="M12 2C10 5 6 6 4 9C2 12 4 16 8 18C10 19 12 17 12 15C12 17 14 19 16 18C20 16 22 12 20 9C18 6 14 5 12 2Z" />
            </svg>
          </motion.div>

          {/* Ambient Warm Spotlight */}
          <div className="absolute w-[450px] h-[450px] rounded-full bg-[radial-gradient(circle_at_center,rgba(201,162,74,0.08)_0%,transparent_75%)] pointer-events-none z-0" />
        </div>

      </div>
    </div>
  );
};
