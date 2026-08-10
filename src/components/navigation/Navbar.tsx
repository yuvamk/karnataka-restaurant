"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, PhoneCall } from "lucide-react";
import { RestaurantConfig } from "@/data/restaurant";

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Our Story", href: "#story" },
    { name: "Signature", href: "#signature" },
    { name: "Menu", href: "#menu" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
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
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 sm:px-8 py-4 flex justify-center`}
      >
        {/* Navigation Bar Container */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={`w-full max-w-7xl flex items-center justify-between px-6 py-3 rounded-full transition-all duration-300 ${
            isScrolled
              ? "bg-[#FFF5D6]/90 backdrop-blur-md border border-[#C9A24A]/40 shadow-[0_4px_20px_rgba(201,162,74,0.15)]"
              : "bg-[#FFF5D6]/70 backdrop-blur-sm border border-[#C9A24A]/25"
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "#home")}
            className="flex items-center gap-2 group cursor-pointer"
          >
            {/* Miniature emblem */}
            <div className="w-8 h-8 rounded-full border border-[#C9A24A] flex items-center justify-center bg-[#64152F] text-[#FFF5D6] font-serif font-bold text-sm shadow-sm transition-transform duration-300 group-hover:scale-105">
              K
            </div>
            <span className="font-serif text-lg tracking-[0.15em] font-bold text-[#64152F] group-hover:text-[#A51F4B] transition-colors duration-300">
              KARNATAKA
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="relative text-[#64152F] font-semibold text-sm tracking-wide transition-colors duration-300 hover:text-[#C9A24A] py-1 px-2 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#C9A24A] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#menu"
              onClick={(e) => handleLinkClick(e, "#menu")}
              className="px-4 py-2 border border-[#C9A24A] rounded-full text-xs font-bold tracking-widest text-[#64152F] hover:bg-[#C9A24A] hover:text-[#FFF5D6] transition-all duration-300 hover:shadow-md"
            >
              VIEW MENU
            </a>
            <a
              href={`tel:${RestaurantConfig.orderLinks.phone || ""}`}
              className="px-4 py-2 bg-[#64152F] border border-[#64152F] rounded-full text-xs font-bold tracking-widest text-[#FFF5D6] hover:bg-[#C9A24A] hover:border-[#C9A24A] hover:text-[#64152F] transition-all duration-300 flex items-center gap-2 hover:shadow-md cursor-pointer"
            >
              <PhoneCall size={12} />
              ORDER NOW
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full bg-[#FFF5D6] border border-[#C9A24A]/40 text-[#64152F] focus:outline-none hover:bg-[#C9A24A]/10 transition-colors duration-200"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </motion.div>
      </header>

      {/* Mobile Navigation Full-screen Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.6, ease: [0.77, 0, 0.18, 1] }}
            className="fixed inset-0 z-40 bg-[#64152F] flex flex-col justify-between px-8 py-24 select-none overflow-hidden"
          >
            {/* Background traditional pattern motif */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
              <div 
                className="w-full h-full"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l30 30-30 30L0 30z' fill='none' stroke='%23C9A24A' stroke-width='0.5'/%3E%3C/svg%3E")`,
                  backgroundRepeat: "repeat",
                }}
              />
            </div>

            {/* Centered Staggered Links */}
            <nav className="flex flex-col items-center gap-6 mt-8">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + idx * 0.08, duration: 0.5, ease: "easeOut" }}
                  className="font-serif text-3xl sm:text-4xl tracking-wider font-semibold text-[#FFF5D6] hover:text-[#E0BD62] transition-colors duration-300 py-2 w-full text-center"
                  style={{ minHeight: "44px" }}
                >
                  {link.name.toUpperCase()}
                </motion.a>
              ))}
            </nav>

            {/* Mobile Call CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex flex-col items-center gap-4 relative z-10"
            >
              <div className="w-12 h-[1px] bg-[#C9A24A]" />
              <a
                href={`tel:${RestaurantConfig.orderLinks.phone || ""}`}
                className="w-full max-w-xs flex items-center justify-center gap-2 py-4 bg-[#C9A24A] text-[#64152F] rounded-full font-bold tracking-widest text-sm hover:bg-[#E0BD62] transition-all duration-300 shadow-md"
                style={{ minHeight: "48px" }}
              >
                <PhoneCall size={16} />
                ORDER NOW
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
