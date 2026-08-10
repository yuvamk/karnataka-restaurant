"use client";

import React from "react";
import { PhoneCall, Mail, MapPin } from "lucide-react";
import { RestaurantConfig } from "@/data/restaurant";

export const Footer: React.FC = () => {
  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="relative bg-[#64152F] text-[#FFF5D6] py-16 px-4 sm:px-8 lg:px-16 overflow-hidden">
      
      {/* Gold Ornamental Top Border Line */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A24A] to-transparent" />
      <div 
        className="absolute top-1 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
        style={{ opacity: 0.8 }}
      >
        <svg width="64" height="12" viewBox="0 0 64 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 6h24L28 2L32 10L36 2L40 6h24" stroke="#C9A24A" strokeWidth="1.5" />
          <circle cx="32" cy="6" r="3" fill="#C9A24A" />
        </svg>
      </div>

      {/* Rotating Background Gold Ornament */}
      <div className="absolute -bottom-24 -right-24 w-[350px] h-[350px] opacity-[0.02] pointer-events-none select-none">
        <svg viewBox="0 0 200 200" className="w-full h-full animate-[spin_120s_linear_infinite]">
          <polygon points="100,10 190,100 100,190 10,100" stroke="#C9A24A" strokeWidth="1" fill="none" />
          <circle cx="100" cy="100" r="70" stroke="#C9A24A" strokeWidth="1" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Brand Description */}
        <div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full border border-[#C9A24A] flex items-center justify-center bg-[#FFF5D6] text-[#64152F] font-serif font-bold text-sm">
              K
            </div>
            <span className="font-serif text-2xl tracking-[0.15em] font-bold text-[#FFF5D6]">
              KARNATAKA
            </span>
          </div>
          
          <p className="text-xs sm:text-sm text-[#F4E5B8]/80 font-medium leading-relaxed max-w-sm mb-6">
            Tradition served beautifully. Bringing the diverse flavor frontiers of South Indian breakfast, North Indian curries, and localized Chinese specialties to your family dinner table.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4">
            <a
              href="#"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full border border-[#C9A24A]/40 flex items-center justify-center text-[#FFF5D6] hover:bg-[#C9A24A] hover:text-[#64152F] transition-all duration-300 shadow-sm"
            >
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full border border-[#C9A24A]/40 flex items-center justify-center text-[#FFF5D6] hover:bg-[#C9A24A] hover:text-[#64152F] transition-all duration-300 shadow-sm"
            >
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Center Column: Quick Navigation Links */}
        <div className="md:col-span-3 flex flex-col items-center md:items-start text-center md:text-left">
          <h4 className="font-serif text-lg font-bold text-[#C9A24A] tracking-wider mb-4">
            Quick Links
          </h4>
          <ul className="flex flex-col gap-2.5 text-xs sm:text-sm font-semibold opacity-80">
            <li>
              <a href="#home" onClick={(e) => handleScrollToSection(e, "#home")} className="hover:text-[#C9A24A] transition-colors duration-200">
                Home Page
              </a>
            </li>
            <li>
              <a href="#story" onClick={(e) => handleScrollToSection(e, "#story")} className="hover:text-[#C9A24A] transition-colors duration-200">
                Our Story
              </a>
            </li>
            <li>
              <a href="#signature" onClick={(e) => handleScrollToSection(e, "#signature")} className="hover:text-[#C9A24A] transition-colors duration-200">
                Signatures
              </a>
            </li>
            <li>
              <a href="#menu" onClick={(e) => handleScrollToSection(e, "#menu")} className="hover:text-[#C9A24A] transition-colors duration-200">
                Interactive Menu
              </a>
            </li>
            <li>
              <a href="#gallery" onClick={(e) => handleScrollToSection(e, "#gallery")} className="hover:text-[#C9A24A] transition-colors duration-200">
                Gallery Showcase
              </a>
            </li>
          </ul>
        </div>

        {/* Right Column: General Contacts summary */}
        <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
          <h4 className="font-serif text-lg font-bold text-[#C9A24A] tracking-wider mb-4">
            Get In Touch
          </h4>
          <ul className="flex flex-col gap-3 text-xs sm:text-sm font-medium opacity-85">
            <li className="flex items-start justify-center md:justify-start gap-2.5">
              <MapPin size={16} className="text-[#C9A24A] shrink-0 mt-0.5" />
              <span className="leading-relaxed">
                Gurgaon, Nai Basti, & Yusuf Sarai (Head Office), Delhi NCR
              </span>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2.5">
              <PhoneCall size={14} className="text-[#C9A24A] shrink-0" />
              <a href={`tel:${RestaurantConfig.orderLinks.phone || ""}`} className="hover:text-[#C9A24A] transition-colors duration-200">
                {RestaurantConfig.orderLinks.phone || "0124-4045451"}
              </a>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2.5">
              <Mail size={14} className="text-[#C9A24A] shrink-0" />
              <span>{RestaurantConfig.emails?.[0] || "karnatakarestaurant@gmail.com"}</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Copyright Footer Sub-section */}
      <div className="relative z-10 w-full max-w-7xl mx-auto border-t border-[#C9A24A]/25 pt-8 mt-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] sm:text-xs tracking-wider opacity-60 text-center sm:text-left">
        <p>© {new Date().getFullYear()} Karnataka Restaurant. All Rights Reserved.</p>
        <p className="font-bold">
          SOUTH INDIAN • NORTH INDIAN • CHINESE • VEG PARADISE
        </p>
      </div>

    </footer>
  );
};
