"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import { RestaurantConfig } from "@/data/restaurant";
import { PaisleyMotif } from "../visual/Decorative";

// Dynamically import heavy WebGL particle canvas for atmosphere, fallback to static on load
const ParticleField = dynamic(
  () => import("../3d/ParticleField").then((mod) => mod.ParticleField),
  { ssr: false, loading: () => <div className="absolute inset-0 bg-transparent" /> }
);

export const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMobile, setIsMobile] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Hook global scroll coordinates to create parallax and scale offsets on video background
  const { scrollY } = useScroll();

  // Scroll transforms for the cinematic transition
  // 1. Slow scale from 1.0 (100%) to 1.08 (108%) as user scrolls down
  const videoScale = useTransform(scrollY, [0, 900], [1.0, 1.08]);
  // 2. Video opacity decreases as user scrolls down, fading into parchment
  const videoOpacity = useTransform(scrollY, [0, 700], [1.0, 0.0]);
  // 3. Typo drifts up and fades out
  const typoY = useTransform(scrollY, [0, 500], [0, -50]);
  const typoOpacity = useTransform(scrollY, [0, 450], [1.0, 0.0]);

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

    // Autoplay verify check
    const video = videoRef.current;
    if (video) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            // Autoplay blocked by browser policy - fall back immediately to poster
            setIsPlaying(false);
          });
      }
    }

    return () => {
      mobileQuery.removeEventListener("change", handleChange);
      motionQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const handleVideoError = () => {
    setVideoError(true);
  };

  const handleScrollToMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const menuSection = document.querySelector("#menu");
    if (menuSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = menuSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="home"
      className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-[#3A201C]"
    >
      {/* 1. Cinematic Background Video Layer with Parallax Scale & Opacity */}
      <motion.div
        style={prefersReducedMotion ? {} : {
          scale: videoScale,
          opacity: videoOpacity
        }}
        className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
      >
        {!videoError && !prefersReducedMotion ? (
          <video
            ref={videoRef}
            src="/videos/karnataka-hero.mp4"
            poster="/images/hero image.png" // High-fidelity thali setup poster
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onError={handleVideoError}
            className="w-full h-full object-cover transition-opacity duration-500"
          />
        ) : (
          // Standard static poster block
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: "url('/images/hero image.png')" }}
          />
        )}
      </motion.div>

      {/* 2. Layered Dark Cinematic overlays to preserve typography contrast */}
      {/* Overlay A: Deep Burgundy/Maroon tone */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#64152F]/35 via-[#3A201C]/20 to-[#64152F]/40 z-1" />
      {/* Overlay B: Warm Black vignette framing */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A0C0A]/35 via-transparent to-[#1A0C0A]/15 z-1" />
      {/* Overlay C: Subtle Golden Atmosphere spotlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,162,74,0.14)_0%,transparent_75%)] z-1" />

      {/* 3. Subtle floating gold particles overlay */}
      {!prefersReducedMotion && <ParticleField isMobile={isMobile} />}

      {/* 4. Main Typography & CTA Overlay (placed above video & masks) */}
      <motion.div
        style={prefersReducedMotion ? {} : {
          y: typoY,
          opacity: typoOpacity
        }}
        className="relative z-10 w-full max-w-5xl px-6 flex flex-col items-center justify-center text-center select-none"
      >
        {/* Motif badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex items-center gap-2 mb-4"
        >
          <PaisleyMotif className="w-5 h-5 text-[#E0BD62] rotate-90" />
          <span className="text-[10px] sm:text-xs tracking-[0.35em] font-bold text-[#E0BD62] uppercase">
            ESTABLISHED TRADITIONS
          </span>
        </motion.div>

        {/* Core Brand Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="
    font-serif
    text-[#FFF5D6]
    font-bold
    leading-none
    uppercase
    text-center
    w-full
    max-w-full
    mb-4
    drop-shadow-[0_4px_16px_rgba(26,12,10,0.6)]
    tracking-[0.04em]
    sm:tracking-[0.1em]
    lg:tracking-[0.18em]
  "
          style={{
            fontSize: "clamp(2.8rem, 10vw, 8rem)",
          }}
        >
          KARNATAKA
        </motion.h1>

        {/* Subtitle list */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xs sm:text-sm tracking-[0.25em] text-[#E0BD62] font-semibold uppercase mb-6"
        >
          SOUTH INDIAN • NORTH INDIAN • CHINESE
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-base sm:text-xl font-serif text-[#F4E5B8] italic tracking-wide max-w-xl mb-10 leading-relaxed"
        >
          "{RestaurantConfig.taglines[0]}"
        </motion.p>

        {/* Action Button Toggles (Touch targets >= 48px) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto z-20"
        >
          <button
            onClick={handleScrollToMenu}
            className="w-full sm:w-auto px-8 py-4 bg-[#C9A24A] hover:bg-[#E0BD62] text-[#64152F] font-bold tracking-widest text-xs rounded-full transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg shadow-black/35 cursor-pointer"
            style={{ minHeight: "48px" }}
          >
            EXPLORE MENU
          </button>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 border border-[#FFF5D6]/40 hover:border-[#E0BD62] hover:bg-[#FFF5D6]/5 text-[#FFF5D6] font-bold tracking-widest text-xs rounded-full transition-all duration-300 text-center flex items-center justify-center cursor-pointer"
            style={{ minHeight: "48px" }}
          >
            BOOK A TABLE
          </a>
        </motion.div>
      </motion.div>

      {/* Smooth section blend divider */}
      {/* <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#FFF5D6] to-transparent z-10 pointer-events-none" /> */}
    </section>
  );
};
