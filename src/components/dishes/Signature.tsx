"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { RestaurantImages } from "@/data/restaurant";
import { GoldDivider } from "../visual/Decorative";

export const Signature: React.FC = () => {
  return (
    <section
      id="signature"
      className="relative py-24 px-4 sm:px-8 lg:px-16 bg-parchment-texture overflow-hidden"
    >
      {/* Background patterns */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='20' cy='20' r='10' fill='none' stroke='%23C9A24A' stroke-width='0.5'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        {/* Headers */}
        <div className="text-center max-w-xl mb-12">
          <span className="text-xs sm:text-sm tracking-[0.25em] text-[#C9A24A] font-bold uppercase">
            CRAFTED WITH DEVOTION
          </span>
          <h2 className="font-serif text-5xl sm:text-6xl text-[#64152F] font-bold mt-2 leading-none">
            Our Signatures
          </h2>
          <GoldDivider color="#64152F" className="opacity-75" />
          <p className="text-sm sm:text-base text-[#3A201C] opacity-80 font-medium">
            A handpicked selection of our most celebrated dishes, balancing time-honored recipes with premium presentation.
          </p>
        </div>

        {/* Signature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full mt-4">
          {RestaurantImages.signatures.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.215, 0.61, 0.355, 1] }}
              whileHover={{ y: -6 }}
              className="gold-border-frame bg-[#FFF5D6]/80 backdrop-blur-sm rounded-2xl overflow-hidden flex flex-col justify-between group shadow-sm transition-all duration-300 hover:shadow-[0_12px_24px_rgba(201,162,74,0.18)]"
            >
              {/* Image Box */}
              <div className="relative w-full aspect-square overflow-hidden border-b border-[#C9A24A]/25">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transform group-hover:scale-106 transition-transform duration-500 ease-out"
                />
                
                {/* Veg Tag */}
                {dish.veg && (
                  <div className="absolute top-4 right-4 bg-white/95 border border-green-600 p-[3px] rounded shadow-sm z-10 flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-600" />
                  </div>
                )}
              </div>

              {/* Card Details */}
              <div className="p-6 flex-grow flex flex-col justify-between bg-gradient-to-b from-transparent to-[#F4E5B8]/30">
                <div>
                  <h3 className="font-serif text-2xl text-[#64152F] font-bold tracking-wide group-hover:text-[#A51F4B] transition-colors duration-300 mb-2">
                    {dish.name}
                  </h3>
                  <p className="text-xs text-[#3A201C] opacity-75 font-medium line-clamp-3 leading-relaxed mb-4">
                    {dish.description}
                  </p>
                </div>
                
                <div className="flex items-center justify-between border-t border-[#C9A24A]/20 pt-4 mt-2">
                  <span className="text-[#C9A24A] font-serif font-bold text-lg">
                    {dish.price ? `₹${dish.price}` : "Price Varies"}
                  </span>
                  <a
                    href="#menu"
                    className="text-[10px] tracking-widest font-bold text-[#64152F] group-hover:text-[#C9A24A] transition-colors duration-300 flex items-center gap-1 uppercase"
                  >
                    Explore More →
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
