"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ZoomIn, X } from "lucide-react";
import { RestaurantImages } from "@/data/restaurant";
import { GoldDivider } from "../visual/Decorative";

export const Gallery: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const filters = ["All", "Food", "Dining", "Drinks", "Desserts", "Interior"];

  const filteredImages = useMemo(() => {
    if (selectedFilter === "All") return RestaurantImages.gallery;
    return RestaurantImages.gallery.filter((img) => img.category === selectedFilter);
  }, [selectedFilter]);

  return (
    <section
      id="gallery"
      className="relative py-24 px-4 sm:px-8 lg:px-16 bg-parchment-texture overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Header */}
        <div className="text-center max-w-xl mb-12">
          <span className="text-xs sm:text-sm tracking-[0.25em] text-[#C9A24A] font-bold uppercase">
            A VISUAL BANQUET
          </span>
          <h2 className="font-serif text-5xl sm:text-6xl text-[#64152F] font-bold mt-2 leading-none">
            Our Gallery
          </h2>
          <GoldDivider color="#64152F" className="opacity-75" />
          <p className="text-sm sm:text-base text-[#3A201C] opacity-80 font-medium">
            Take a visual tour through our authentic dishes, vibrant dining spaces, and artisanal drinks.
          </p>
        </div>

        {/* Gallery Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 bg-[#FFF5D6]/60 p-1.5 rounded-full border border-[#C9A24A]/25 max-w-fit shadow-sm">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 sm:px-6 py-2 rounded-full text-xs font-bold tracking-wider transition-all duration-300 cursor-pointer ${
                selectedFilter === filter
                  ? "bg-[#64152F] text-[#FFF5D6] shadow"
                  : "text-[#64152F] hover:bg-[#C9A24A]/10"
              }`}
            >
              {filter.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Masonry Image Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 w-full"
        >
          <AnimatePresence>
            {filteredImages.map((img, idx) => (
              <motion.div
                layout
                key={img.src}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setActiveImage(img.src)}
                className={`relative rounded-2xl overflow-hidden cursor-pointer shadow-sm group border border-[#C9A24A]/20 aspect-square ${
                  // Make some images double-span to create a masonry-like grid
                  idx === 0 || idx === 5 ? "md:col-span-2 md:aspect-[2/1]" : "col-span-1"
                }`}
              >
                {/* Image */}
                <Image
                  src={img.src}
                  alt={img.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 500px"
                  className="object-cover transform group-hover:scale-106 transition-transform duration-500 ease-out"
                />

                {/* Gold Highlight Overlay */}
                <div className="absolute inset-0 bg-[#64152F]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center z-10">
                  <div className="w-10 h-10 rounded-full bg-[#FFF5D6] border border-[#C9A24A] flex items-center justify-center text-[#64152F] transform scale-75 group-hover:scale-100 transition-transform duration-300 shadow">
                    <ZoomIn size={18} />
                  </div>
                  <h4 className="font-serif text-[#FFF5D6] text-xl sm:text-2xl font-bold tracking-wide mt-3 select-none">
                    {img.title}
                  </h4>
                  <span className="text-[10px] tracking-widest text-[#E0BD62] font-semibold uppercase mt-1 select-none">
                    {img.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImage(null)}
            className="fixed inset-0 z-[1000] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center focus:outline-none transition-colors duration-200"
            >
              <X size={24} />
            </button>

            {/* Modal Image Wrapper */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl aspect-video sm:aspect-square max-h-[85vh] rounded-xl overflow-hidden border border-[#C9A24A]/40"
              onClick={(e) => e.stopPropagation()} // Prevent closing on image click
            >
              <Image
                src={activeImage}
                alt="Selected Gallery Preview"
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
