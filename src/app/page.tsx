"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";

// Core Components
import { Preloader } from "@/components/ui/Preloader";
import { Navbar } from "@/components/navigation/Navbar";
import { Hero } from "@/components/hero/Hero";
import { OurStory } from "@/components/story/OurStory";
import { KitchenVideo } from "@/components/story/KitchenVideo";
import { Cuisines } from "@/components/cuisine/Cuisines";
import { Signature } from "@/components/dishes/Signature";
import { MenuSection } from "@/components/menu/MenuSection";
import { Gallery } from "@/components/gallery/Gallery";
import { Contact } from "@/components/contact/Contact";
import { Footer } from "@/components/footer/Footer";

// Visual Highlight Components
import { GoldGlow } from "@/components/visual/GoldGlow";

// Dynamically import heavy 3D Showcase (lazy load with skeleton loading placeholder)
const Showcase3D = dynamic(
  () => import("@/components/3d/Showcase3D").then((mod) => mod.Showcase3D),
  {
    ssr: false,
    loading: () => (
      <div className="h-screen w-full bg-[#3A201C] flex flex-col justify-center items-center text-[#FFF5D6] font-serif gap-3 select-none">
        <span className="text-xl tracking-widest uppercase animate-pulse">
          PREPARING SHOWCASE...
        </span>
      </div>
    ),
  }
);

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  React.useEffect(() => {
    if (isLoaded) {
      window.scrollTo(0, 0);
      
      // Override delayed Next.js router scroll restorations
      const t1 = setTimeout(() => window.scrollTo(0, 0), 100);
      const t2 = setTimeout(() => window.scrollTo(0, 0), 300);
      const t3 = setTimeout(() => window.scrollTo(0, 0), 600);

      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }
  }, [isLoaded]);

  return (
    <>
      {/* 1. Preloader sequence */}
      <Preloader onComplete={() => setIsLoaded(true)} />

      {/* 2. Main Page Content (renders after Preloader completes exit transition) */}
      <AnimatePresence>
        {isLoaded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col min-h-screen relative"
          >
            {/* Ambient Gold Radial lighting overlay */}
            <GoldGlow />

            {/* Navigation Header */}
            <Navbar />

            {/* Main Sections */}
            <main className="flex-grow">
              <Hero />
              <OurStory /> {/* Pinned/Revealed Heritage Story section */}
              <KitchenVideo /> {/* Secondary cinematic dosa-prep video transition loop */}
              <Cuisines /> {/* Cuisine Category Cards */}
              <Showcase3D /> {/* Scroll-based layered 3D dosa assembly */}
              <Signature /> {/* Signature Dishes with gentle rise and fade cards */}
              <MenuSection />
              <Gallery />
              <Contact />
            </main>

            {/* Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
