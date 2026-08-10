"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { Search, AlertTriangle, Leaf, HelpCircle } from "lucide-react";
import { MenuData, MenuItem, MenuCategory } from "@/data/menu";
import { GoldDivider } from "../visual/Decorative";

export const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("South Indian Snacks");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categoryRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  const isMounted = useRef(false);

  // Auto-scroll mobile category selector to active button
  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true;
      return;
    }
    const activeBtn = categoryRefs.current[activeCategory];
    if (activeBtn) {
      activeBtn.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeCategory]);

  // Filter items logic
  const filteredMenu = useMemo(() => {
    return MenuData.map((cat) => {
      const items = cat.items.filter((item) => {
        // Search matches name or description
        const matchesSearch =
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesSearch;
      });

      return {
        ...cat,
        items,
      };
    }).filter((cat) => cat.items.length > 0);
  }, [searchQuery]);

  // Check if we are searching, so we show all categories containing matches
  const isSearching = searchQuery.length > 0;

  return (
    <section
      id="menu"
      className="relative py-24 px-4 sm:px-8 lg:px-16 bg-[#FFF5D6] overflow-hidden"
    >
      {/* Texture backing */}
      <div className="absolute inset-0 bg-parchment-texture opacity-30 pointer-events-none" />

      {/* Decorative corners */}
      <div className="absolute top-0 inset-x-0 h-10 bg-gradient-to-b from-[#64152F]/10 to-transparent pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Header */}
        <div className="text-center max-w-xl mb-12">
          <span className="text-xs sm:text-sm tracking-[0.25em] text-[#C9A24A] font-bold uppercase">
            A CULINARY MAP
          </span>
          <h2 className="font-serif text-5xl sm:text-6xl text-[#64152F] font-bold mt-2 leading-none">
            Interactive Menu
          </h2>
          <GoldDivider color="#64152F" className="opacity-75" />
          <p className="text-sm sm:text-base text-[#3A201C] opacity-80 font-medium">
            Explore authentic flavors across our traditional categories. Search to discover delicious South Indian, North Indian, and Chinese specialties.
          </p>
        </div>

        {/* Filter Toolbar: Search + Pure Veg Badge */}
        <div className="w-full max-w-4xl bg-[#FFF5D6] gold-border-frame p-4 sm:p-6 rounded-2xl flex flex-col md:flex-row gap-4 justify-between items-center mb-12 shadow-sm">
          
          {/* Search Box */}
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-[#FFF5D6] border border-[#C9A24A]/40 focus:border-[#C9A24A] focus:outline-none rounded-full text-sm text-[#3A201C] font-semibold transition-all duration-300 placeholder-[#3A201C]/50"
            />
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-[#C9A24A]" />
          </div>

          {/* 100% Pure Veg badge */}
          <div className="flex items-center gap-3 bg-[#15803d]/5 border border-[#15803d]/20 px-5 py-3 rounded-full shadow-sm select-none">
            <div className="w-6 h-6 border-2 border-[#15803d] flex items-center justify-center p-[3px] rounded bg-white">
              <div className="w-2.5 h-2.5 rounded-full bg-[#15803d] animate-pulse" />
            </div>
            <span className="text-xs font-bold tracking-widest text-[#15803d] uppercase">
              100% Pure Veg Paradise
            </span>
          </div>

        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 w-full items-start">
          
          {/* Left / Top Sticky Categories Sidebar (hidden on search) */}
          {!isSearching && (
            <div className="lg:col-span-3 lg:sticky lg:top-28 z-20 w-full bg-[#FFF5D6] gold-border-frame p-4 rounded-2xl max-h-[70vh] lg:overflow-y-auto shadow-sm">
              <span className="hidden lg:block text-xs font-bold tracking-[0.2em] text-[#C9A24A] mb-4 uppercase text-center lg:text-left">
                Categories
              </span>
              
              {/* Category buttons list - Scrollable on mobile, column on desktop */}
              <div className="flex lg:flex-col overflow-x-auto lg:overflow-visible gap-2 no-scrollbar py-1 lg:py-0 w-full">
                {MenuData.map((cat) => (
                  <button
                    key={cat.category}
                    ref={(el) => { categoryRefs.current[cat.category] = el; }}
                    onClick={() => setActiveCategory(cat.category)}
                    className={`whitespace-nowrap px-4 py-2.5 rounded-lg text-left text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 w-full flex items-center justify-between cursor-pointer ${
                      activeCategory === cat.category
                        ? "bg-[#64152F] text-[#FFF5D6] translate-x-1"
                        : "text-[#64152F] hover:bg-[#F4E5B8]"
                    }`}
                  >
                    <span>{cat.category}</span>
                    <span className="text-[10px] opacity-60 ml-2 font-mono">
                      ({cat.items.length})
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Right Content Column: Dishes List */}
          <div className={`${isSearching ? "lg:col-span-12" : "lg:col-span-9"} w-full`}>
            
            {/* If searching, render all matched categories grouped */}
            {isSearching ? (
              <div className="flex flex-col gap-12">
                {filteredMenu.length === 0 ? (
                  <div className="text-center py-16 gold-border-frame rounded-2xl bg-[#FFF5D6]/40">
                    <HelpCircle className="w-12 h-12 text-[#C9A24A] mx-auto mb-4 opacity-60" />
                    <h3 className="font-serif text-3xl text-[#64152F] font-bold">No Dishes Found</h3>
                    <p className="text-sm text-[#3A201C]/80 mt-2">Try adjusting your search query or dietary filters.</p>
                  </div>
                ) : (
                  filteredMenu.map((cat) => (
                    <div key={cat.category} className="flex flex-col">
                      <h3 className="font-serif text-3xl text-[#64152F] font-bold border-b border-[#C9A24A]/40 pb-2 mb-6 tracking-wide flex items-center gap-3">
                        <span className="w-2.5 h-2.5 bg-[#C9A24A] rounded-full" />
                        {cat.category}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {cat.items.map((item) => (
                          <MenuCard key={item.name} item={item} />
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            ) : (
              // Tabbed Layout - show items for active category only
              <div className="flex flex-col">
                <h3 className="font-serif text-4xl text-[#64152F] font-bold border-b border-[#C9A24A]/30 pb-3 mb-8 tracking-wide flex items-center gap-3">
                  <span className="w-3 h-3 bg-[#C9A24A] rounded-full" />
                  {activeCategory}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {MenuData.find((cat) => cat.category === activeCategory)?.items.map((item) => (
                    <MenuCard key={item.name} item={item} />
                  )) || (
                    <div className="text-center py-8 text-[#3A201C] col-span-2">
                      No items in this category.
                    </div>
                  )}
                </div>
              </div>
            )}
            
          </div>

        </div>

      </div>
    </section>
  );
};

// Sub-Component: Individual Menu Item Card
const MenuCard: React.FC<{ item: MenuItem }> = ({ item }) => {
  return (
    <div className="relative gold-border-frame bg-[#FFF5D6]/80 p-5 sm:p-6 rounded-2xl shadow-sm flex flex-col justify-between hover:shadow-[0_8px_16px_rgba(201,162,74,0.12)] hover:-translate-y-[2px] transition-all duration-300 group">
      
      {/* Title & Veg Indicator */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-2.5">
          {/* Veg Tag */}
          <div 
            className="mt-1 bg-white border border-green-600 p-[2px] rounded shrink-0 flex items-center justify-center"
            title="Vegetarian"
          >
            <div className="w-2 h-2 rounded-full bg-green-600" />
          </div>
          
          <div>
            <h4 className="font-serif text-xl sm:text-2xl text-[#64152F] font-bold tracking-wide leading-tight group-hover:text-[#A51F4B] transition-colors duration-300">
              {item.name}
            </h4>
            <p className="text-[10px] text-green-700 font-bold tracking-wider flex items-center gap-1 mt-0.5" style={{ opacity: 0.9 }}>
              <Leaf size={10} />
              VEGETARIAN
            </p>
          </div>
        </div>

        {/* Price & Verification Label */}
        <div className="flex flex-col items-end shrink-0">
          <span className="font-serif font-bold text-lg text-[#C9A24A] group-hover:text-[#E0BD62] transition-colors duration-300">
            {item.price ? `₹${item.price}` : "Price Varies"}
          </span>
          {item.needsVerification && (
            <span className="text-[9px] text-amber-700 bg-amber-500/10 border border-amber-600/30 px-1.5 py-0.5 rounded font-bold tracking-wider flex items-center gap-0.5 mt-1">
              <AlertTriangle size={8} />
              VERIFY
            </span>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-[#3A201C] opacity-75 font-medium leading-relaxed mt-3 pr-2">
        {item.description}
      </p>

      {/* Subtle gold separator bottom corner decoration */}
      <div className="absolute bottom-2 right-2 opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity duration-300">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A24A">
          <path d="M22 2v20H2" strokeWidth="1" />
        </svg>
      </div>

    </div>
  );
};
