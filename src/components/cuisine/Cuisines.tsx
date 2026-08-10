"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { RestaurantImages } from "@/data/restaurant";
import { GoldDivider, OctagonalFrame } from "../visual/Decorative";

export const Cuisines: React.FC = () => {
  const categories = [
    {
      id: "south-indian",
      title: "South Indian",
      image: RestaurantImages.cuisines.southIndian,
      desc: "Delicate, light fermented crepes, aromatic sambar, fresh ground coconut chutneys, and rich filter coffee.",
    },
    {
      id: "north-indian",
      title: "North Indian",
      image: RestaurantImages.cuisines.northIndian,
      desc: "Creamy butter gravies, charcoal-grilled tandoori roti and naan, aromatic jeera rice, and rich dal makhani.",
    },
    {
      id: "chinese",
      title: "Chinese Special",
      image: RestaurantImages.cuisines.chinese,
      desc: "Indo-Chinese fusion featuring spicy wok-fried hakka noodles and savory vegetable manchurian gravy.",
    },
  ];

  // 3D Tilt calculation
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    const angleX = -(y - yc) / 12; // tilt angle X
    const angleY = (x - xc) / 12; // tilt angle Y
    card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) scale(1.02)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
  };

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
      id="cuisines"
      className="relative py-24 px-4 sm:px-8 lg:px-16 bg-gradient-to-b from-[#FFF5D6] via-[#F4E5B8] to-[#FFF5D6] overflow-hidden z-20"
    >
      {/* Subtle traditional texture */}
      <div className="absolute inset-0 bg-parchment-texture opacity-10 pointer-events-none" />

      {/* Decorative vectors */}
      <div className="absolute top-10 left-10 w-24 h-24 border-t border-l border-[#C9A24A]/20 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-24 h-24 border-b border-r border-[#C9A24A]/20 pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">

        {/* Categories Section */}
        <div className="text-center max-w-xl mb-12">
          <span className="text-xs sm:text-sm tracking-[0.25em] text-[#C9A24A] font-bold uppercase">
            EXPLORE FLAVOUR FRONTIERS
          </span>
          <h2 className="font-serif text-5xl sm:text-6xl text-[#64152F] font-bold mt-2 leading-none">
            Cuisine Categories
          </h2>
          <GoldDivider color="#64152F" className="opacity-75" />
        </div>

        {/* Grid of Cuisine Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full mt-4">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-lg group cursor-pointer border border-[#C9A24A]/25 transition-transform duration-300 ease-out"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Backing Image */}
              <Image
                src={cat.image}
                alt={`${cat.title} Category`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transform scale-102 group-hover:scale-110 transition-transform duration-700 ease-out"
              />

              {/* Tint overlay (Dark Maroon gradient) */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#64152F]/90 via-[#64152F]/45 to-transparent transition-opacity duration-300 group-hover:from-[#64152F]" />

              {/* Gold borders that animate in on hover */}
              <div className="absolute inset-4 border border-[#C9A24A]/30 opacity-60 rounded-2xl pointer-events-none group-hover:scale-102 transition-all duration-500 ease-out" />
              <div className="absolute inset-[22px] border border-dashed border-[#C9A24A]/20 opacity-40 rounded-xl pointer-events-none" />

              {/* Content overlay */}
              <div 
                className="absolute inset-0 flex flex-col justify-end p-8 text-center text-white"
                style={{ transform: "translateZ(30px)" }}
              >
                <h3 className="font-serif text-4xl sm:text-5xl font-bold text-[#FFF5D6] group-hover:text-[#E0BD62] transition-colors duration-300 mb-3 select-none">
                  {cat.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-[#F4E5B8] opacity-80 group-hover:opacity-100 transition-opacity duration-300 font-medium leading-relaxed mb-6 select-none line-clamp-3">
                  {cat.desc}
                </p>

                <button
                  onClick={handleScrollToMenu}
                  className="w-fit mx-auto px-6 py-2.5 bg-[#C9A24A] hover:bg-[#E0BD62] text-[#64152F] font-bold text-xs tracking-widest rounded-full transition-all duration-300 transform group-hover:scale-105 cursor-pointer"
                >
                  EXPLORE
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
