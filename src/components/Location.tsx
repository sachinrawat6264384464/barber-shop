"use client";

import React from "react";
import { MapPin, Compass, Car, Phone, Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function Location() {
  const address = "742 Fifth Avenue, Penthouse 4B, Manhattan, NY 10019";
  const mapQueryUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <section id="location" className="py-24 md:py-32 bg-[#090909] relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-gold-primary/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold-primary mb-4">
            Our Lounge
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Location & Valet Details
          </h2>
          <div className="w-24 h-[1px] bg-gold-primary/40 mb-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto">
          
          {/* Location details card (Left 5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 glass-card p-8 border border-white/5 bg-[#0e0e0e]/80">
            <div>
              <span className="text-gold-primary text-[10px] uppercase font-bold tracking-widest block mb-2">APEX & CO. Manhattan</span>
              <h3 className="font-serif text-2xl font-bold text-white mb-6">The Penthouse Suite</h3>
              
              <div className="space-y-6">
                {/* Address */}
                <div className="flex gap-4 items-start">
                  <MapPin className="h-5 w-5 text-gold-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-1">Salon Address</h4>
                    <p className="text-gray-400 text-xs font-light leading-relaxed">
                      {address}
                    </p>
                  </div>
                </div>

                {/* Valet / Parking */}
                <div className="flex gap-4 items-start">
                  <Car className="h-5 w-5 text-gold-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-1">Valet Parking</h4>
                    <p className="text-gray-400 text-xs font-light leading-relaxed">
                      Complimentary 2-hour valet parking is provided at the main Fifth Avenue entrance. Validation tickets are handed out post-service.
                    </p>
                  </div>
                </div>

                {/* Phone & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/5 pt-6 mt-6">
                  <div className="flex gap-2 items-center">
                    <Phone className="h-4 w-4 text-gold-primary shrink-0" />
                    <div>
                      <p className="text-[9px] uppercase text-gray-500 font-bold tracking-wider">Phone</p>
                      <p className="text-white text-xs font-semibold mt-0.5">+1 (212) 555-8800</p>
                    </div>
                  </div>
                  <div className="flex gap-2 items-center">
                    <Mail className="h-4 w-4 text-gold-primary shrink-0" />
                    <div>
                      <p className="text-[9px] uppercase text-gray-500 font-bold tracking-wider">Email</p>
                      <p className="text-white text-xs font-semibold mt-0.5">lounge@apexandco.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <a
                href={mapQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full gold-filled-btn py-4 text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2"
              >
                <Compass className="h-4 w-4" />
                Get Directions on Google Maps
              </a>
            </div>
          </div>

          {/* Interactive Mock Map container (Right 7 Cols) */}
          <div className="lg:col-span-7 relative h-[450px] border border-gold-primary/20 bg-[#070707] overflow-hidden group">
            {/* SVG Dark styled map representation */}
            <svg 
              className="absolute inset-0 w-full h-full opacity-60 pointer-events-none" 
              viewBox="0 0 800 500" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Grid Gridlines for design */}
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#grid)" />
              
              {/* Rivers / Parks */}
              <path d="M-10 100 Q150 180 300 210 T810 260" stroke="#121212" strokeWidth="60" strokeLinecap="round" />
              <rect x="500" y="30" width="220" height="150" fill="#0c0d0c" rx="8" />
              <text x="610" y="110" fill="rgba(255,255,255,0.05)" fontFamily="sans-serif" fontSize="14" fontWeight="bold" textAnchor="middle">CENTRAL PARK</text>

              {/* Roads / Avenues */}
              <line x1="120" y1="-10" x2="280" y2="510" stroke="rgba(212, 175, 55, 0.05)" strokeWidth="12" />
              <line x1="450" y1="-10" x2="610" y2="510" stroke="rgba(212, 175, 55, 0.07)" strokeWidth="18" /> {/* 5th Ave */}
              <text x="590" y="320" fill="rgba(212, 175, 55, 0.15)" fontFamily="sans-serif" fontSize="10" fontWeight="bold" transform="rotate(72 590 320)" letterSpacing="2">FIFTH AVENUE</text>

              <line x1="-10" y1="180" x2="810" y2="180" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="8" />
              <line x1="-10" y1="340" x2="810" y2="340" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="8" />
              <line x1="-10" y1="260" x2="810" y2="260" stroke="rgba(212, 175, 55, 0.05)" strokeWidth="10" /> {/* 57th St */}
              <text x="320" y="252" fill="rgba(212, 175, 55, 0.15)" fontFamily="sans-serif" fontSize="10" fontWeight="bold" letterSpacing="2">57TH STREET</text>
            </svg>

            {/* Glowing Map HUD overlay */}
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-black pointer-events-none" />

            {/* Glowing gold pulsing marker */}
            <div className="absolute top-[280px] left-[520px] transform -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
              {/* Ripple circles */}
              <div className="absolute w-24 h-24 rounded-full bg-gold-primary/10 border border-gold-primary/20 animate-ping pointer-events-none" />
              <div className="absolute w-12 h-12 rounded-full bg-gold-primary/25 animate-pulse pointer-events-none" />
              
              {/* Solid pin */}
              <div className="relative w-7 h-7 rounded-full bg-black border-2 border-gold-primary flex items-center justify-center shadow-lg shadow-black">
                <div className="w-2.5 h-2.5 bg-gold-primary rounded-full animate-pulse" />
              </div>

              {/* Tooltip */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="mt-3 bg-black border border-gold-primary/30 px-3.5 py-1.5 flex flex-col items-center shadow-lg"
              >
                <span className="font-serif text-[10px] font-bold text-white uppercase tracking-widest">APEX & CO.</span>
                <span className="text-[8px] text-gold-primary uppercase font-bold tracking-wider mt-0.5">PENTHOUSE SUITE</span>
              </motion.div>
            </div>
            
            {/* Live map toggle indicator in top right */}
            <div className="absolute top-4 right-4 bg-black/80 border border-white/5 py-1 px-3 flex items-center gap-1.5 z-20">
              <span className="w-1.5 h-1.5 bg-gold-primary rounded-full animate-pulse" />
              <span className="text-[8px] uppercase tracking-widest text-gray-400 font-semibold">Tactical Map View</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
