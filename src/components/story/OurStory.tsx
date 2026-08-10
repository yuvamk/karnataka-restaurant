"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { RestaurantImages } from "@/data/restaurant";

export const OurStory: React.FC = () => {
  const handleScrollToMenu = () => {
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
      id="story"
      className="relative py-28 px-4 sm:px-8 lg:px-16 bg-[#FFF5D6] overflow-hidden z-20"
    >
      {/* Layered Parchment texture background that fades in */}
      <div className="absolute inset-0 bg-parchment-texture opacity-30 pointer-events-none" />

      {/* Decorative borders */}
      <div className="absolute top-10 left-10 w-24 h-24 border-t border-l border-[#C9A24A]/20 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-24 h-24 border-b border-r border-[#C9A24A]/20 pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Narration Details */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-6 flex flex-col justify-center text-center lg:text-left items-center lg:items-start"
        >
          <span className="text-xs sm:text-sm tracking-[0.25em] text-[#C9A24A] font-bold uppercase mb-2">
            THE HERITAGE STORY
          </span>
          <h2 className="font-serif text-5xl sm:text-6xl text-[#64152F] font-bold leading-none mb-6">
            Karnataka Traditions
          </h2>
          <div className="w-12 h-[1px] bg-[#C9A24A] mb-6 hidden lg:block" />
          
          <p className="text-sm sm:text-base text-[#3A201C] opacity-85 leading-relaxed font-semibold mb-4">
            Named after the vibrant southern land of rich history and flavor, Karnataka restaurant brings the ultimate culinary journey of India under one roof. We carry forward a family-friendly dining ethos, serving authentic cuisine prepared with recipes passed down through generations.
          </p>
          <p className="text-sm sm:text-base text-[#3A201C] opacity-85 leading-relaxed font-semibold mb-8">
            Our kitchen blends local South Indian breakfast items like golden crispy dosas and fluffy idlis with rich tandoor baked breads and savory curries from North India, along with our localized Indo-Chinese menu. Every platter is a celebration of spices, aromas, and traditional hospitality.
          </p>
          
          <button
            onClick={handleScrollToMenu}
            className="px-8 py-4 bg-[#64152F] hover:bg-[#C9A24A] text-[#FFF5D6] hover:text-[#64152F] font-bold text-xs tracking-widest rounded-full transition-all duration-300 shadow-md cursor-pointer"
          >
            DISCOVER MORE
          </button>
        </motion.div>
        
        {/* Right: Framed interior photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-6 flex justify-center items-center"
        >
          <div className="w-full max-w-lg aspect-[4/3] relative rounded-2xl overflow-hidden shadow-2xl gold-border-frame">
            <Image
              src={RestaurantImages.restaurant.interior}
              alt="Inside Karnataka Restaurant traditional dining area"
              fill
              sizes="(max-width: 640px) 100vw, 500px"
              className="object-cover"
              priority={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#64152F]/40 to-transparent pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
