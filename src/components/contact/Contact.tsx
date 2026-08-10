"use client";

import React, { useState } from "react";
import { Phone, MapPin, Mail, Clock, Send, AlertCircle } from "lucide-react";
import { RestaurantConfig } from "@/data/restaurant";
import { GoldDivider } from "../visual/Decorative";

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"IDLE" | "SUCCESS" | "ERROR">("IDLE");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("ERROR");
      return;
    }
    // Simulate inquiry submit
    setStatus("SUCCESS");
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setStatus("IDLE"), 4000);
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-4 sm:px-8 lg:px-16 bg-[#FFF5D6] overflow-hidden"
    >
      <div className="absolute inset-0 bg-parchment-texture opacity-25 pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Header */}
        <div className="text-center max-w-xl mb-16">
          <span className="text-xs sm:text-sm tracking-[0.25em] text-[#C9A24A] font-bold uppercase">
            FIND A TABLE
          </span>
          <h2 className="font-serif text-5xl sm:text-6xl text-[#64152F] font-bold mt-2 leading-none">
            Locations & Contact
          </h2>
          <GoldDivider color="#64152F" className="opacity-75" />
          <p className="text-sm sm:text-base text-[#3A201C] opacity-80 font-medium">
            Visit us at any of our outlets or send an inquiry to plan a corporate event or private family celebration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full mt-4 items-start">
          
          {/* Left Side: Branch locations list */}
          <div className="lg:col-span-6 flex flex-col gap-6 w-full">
            {RestaurantConfig.locations.map((loc) => (
              <div
                key={loc.name}
                className="gold-border-frame bg-[#FFF5D6]/90 p-6 rounded-2xl shadow-sm hover:shadow-[0_8px_16px_rgba(201,162,74,0.08)] transition-all duration-300 relative group"
              >
                {loc.needsVerification && (
                  <div className="absolute top-4 right-4 text-[9px] text-amber-700 bg-amber-500/10 border border-amber-600/30 px-2 py-0.5 rounded font-bold tracking-wider flex items-center gap-1">
                    <AlertCircle size={10} />
                    UNVERIFIED
                  </div>
                )}
                
                <h3 className="font-serif text-2xl text-[#64152F] font-bold mb-3 tracking-wide flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#C9A24A] rounded-full" />
                  {loc.name}
                </h3>
                
                <div className="flex flex-col gap-3 mt-4 text-xs sm:text-sm text-[#3A201C] font-semibold opacity-90 pr-8">
                  <div className="flex items-start gap-2.5">
                    <MapPin size={16} className="text-[#C9A24A] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{loc.address}</span>
                  </div>
                  
                  <div className="flex items-center gap-2.5">
                    <Phone size={15} className="text-[#C9A24A] shrink-0" />
                    <div className="flex flex-wrap gap-2">
                      {loc.phones.map((phone, i) => (
                        <a 
                          key={phone}
                          href={`tel:${phone}`}
                          className="hover:text-[#A51F4B] transition-colors duration-200"
                        >
                          {phone}{i < loc.phones.length - 1 ? "," : ""}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* General Info Box */}
            <div className="gold-border-frame bg-[#64152F] p-6 rounded-2xl shadow-sm text-[#FFF5D6] mt-2">
              <h4 className="font-serif text-xl font-bold tracking-wide text-[#E0BD62] mb-3">
                General Operations
              </h4>
              <div className="flex flex-col gap-3 text-xs sm:text-sm opacity-90 font-medium">
                <div className="flex items-center gap-2.5">
                  <Clock size={16} className="text-[#E0BD62]" />
                  <span>
                    Hours: {RestaurantConfig.openingHours || "11:00 AM - 11:00 PM (Subject to verification)"}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail size={16} className="text-[#E0BD62]" />
                  <span>
                    Email: {RestaurantConfig.emails?.join(", ") || "contact@karnataka-restaurant.com (Subject to verification)"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Inquiry Form */}
          <div className="lg:col-span-6 w-full">
            <div className="gold-border-frame bg-[#FFF5D6]/90 p-6 sm:p-8 rounded-2xl shadow-sm">
              <h3 className="font-serif text-3xl text-[#64152F] font-bold mb-2 tracking-wide text-center lg:text-left">
                Get In Touch
              </h3>
              <p className="text-xs text-[#3A201C] opacity-75 font-semibold leading-relaxed mb-6 text-center lg:text-left">
                Have a question or feedback? Drop us a line and our management team will reach out.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-[10px] font-bold tracking-wider text-[#64152F] uppercase">Your Name</label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rahul Kumar"
                      className="px-4 py-3 bg-[#FFF5D6] border border-[#C9A24A]/40 focus:border-[#C9A24A] focus:outline-none rounded-xl text-xs sm:text-sm font-semibold"
                    />
                  </div>
                  
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-[10px] font-bold tracking-wider text-[#64152F] uppercase">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. rahul@example.com"
                      className="px-4 py-3 bg-[#FFF5D6] border border-[#C9A24A]/40 focus:border-[#C9A24A] focus:outline-none rounded-xl text-xs sm:text-sm font-semibold"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="subject" className="text-[10px] font-bold tracking-wider text-[#64152F] uppercase">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Table Booking, Party Catering"
                    className="px-4 py-3 bg-[#FFF5D6] border border-[#C9A24A]/40 focus:border-[#C9A24A] focus:outline-none rounded-xl text-xs sm:text-sm font-semibold"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-[10px] font-bold tracking-wider text-[#64152F] uppercase">Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us what you need..."
                    className="px-4 py-3 bg-[#FFF5D6] border border-[#C9A24A]/40 focus:border-[#C9A24A] focus:outline-none rounded-xl text-xs sm:text-sm font-semibold resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#64152F] hover:bg-[#C9A24A] text-[#FFF5D6] hover:text-[#64152F] font-bold tracking-widest text-xs rounded-xl transition-all duration-300 shadow-md cursor-pointer"
                  style={{ minHeight: "44px" }}
                >
                  <Send size={12} />
                  SEND MESSAGE
                </button>

                {status === "SUCCESS" && (
                  <p className="text-xs text-green-700 bg-green-500/10 border border-green-500/20 px-4 py-3 rounded-lg text-center font-bold tracking-wide mt-2">
                    Message sent successfully! We will get back to you shortly.
                  </p>
                )}

                {status === "ERROR" && (
                  <p className="text-xs text-red-700 bg-red-500/10 border border-red-500/20 px-4 py-3 rounded-lg text-center font-bold tracking-wide mt-2">
                    Please fill out all required fields.
                  </p>
                )}
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
