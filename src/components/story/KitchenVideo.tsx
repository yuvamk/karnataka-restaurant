"use client";

import React, { useRef, useEffect, useState } from "react";
import { Play, VolumeX } from "lucide-react";

export const KitchenVideo: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    // Standard autoplay check
    const video = videoRef.current;
    if (video) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            // Autoplay was blocked
            setIsPlaying(false);
          });
      }
    }
  }, []);

  const handleVideoError = () => {
    setLoadError(true);
  };

  return (
    <section className="relative py-12 px-4 sm:px-8 bg-parchment-texture overflow-hidden flex justify-center items-center z-20">
      <div className="w-full max-w-5xl aspect-[21/9] sm:aspect-[2.35/1] relative rounded-2xl overflow-hidden shadow-2xl gold-border-frame bg-[#3A201C]">
        
        {/* The video element with falls backs */}
        {!loadError ? (
          <video
            ref={videoRef}
            src="/videos/kitchen-story.mp4"
            poster="/images/IDLI  VADA.png" // Fallback high-quality image of steaming idli-vada (prep context)
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onError={handleVideoError}
            className="w-full h-full object-cover select-none pointer-events-none"
          />
        ) : (
          // In case the file is missing/fails to load, show a static poster with a warm atmosphere overlay
          <div 
            className="w-full h-full bg-cover bg-center relative"
            style={{ backgroundImage: `url('/images/IDLI  VADA.png')` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#64152F]/70 via-[#3A201C]/50 to-transparent" />
          </div>
        )}

        {/* Cinematic dark mask overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3A201C]/50 via-transparent to-transparent pointer-events-none" />
        
        {/* Subtle Gold light overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,162,74,0.06)_0%,transparent_75%)] pointer-events-none" />

        {/* Small floating badge */}
        <div className="absolute bottom-4 left-6 z-10 flex items-center gap-2 select-none">
          <div className="w-2 h-2 rounded-full bg-[#E0BD62] animate-pulse" />
          <span className="text-[10px] tracking-[0.25em] font-bold text-[#FFF5D6] uppercase drop-shadow">
            KITCHEN PREPARATION FILM
          </span>
        </div>
      </div>
    </section>
  );
};
