"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { motion } from "framer-motion";

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

export default function Gallery() {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0-100)
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: "cut1",
      title: "Mid Skin Fade & Hard Part",
      category: "Haircuts",
      image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: "cut2",
      title: "Executive Scissor Cut & Pompadour",
      category: "Styling",
      image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: "cut3",
      title: "Beard Sculpt & Sharp Razor Line",
      category: "Beard Grooming",
      image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: "cut4",
      title: "Classic Buzz Cut & Beard Fade",
      category: "Haircuts",
      image: "https://images.unsplash.com/photo-1605497746444-ac9da58d7c49?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: "cut5",
      title: "Textured Crop & Taper Fade",
      category: "Haircuts",
      image: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: "cut6",
      title: "Platinum Highlight Tips & Messy Quiff",
      category: "Coloring",
      image: "https://images.unsplash.com/photo-1620331702289-448a6ebc6856?q=80&w=600&auto=format&fit=crop",
    },
  ];

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, position)));
  };

  useEffect(() => {
    const handleMouseUpGlobal = () => {
      isDragging.current = false;
    };
    
    window.addEventListener("mouseup", handleMouseUpGlobal);
    window.addEventListener("touchend", handleMouseUpGlobal);
    
    return () => {
      window.removeEventListener("mouseup", handleMouseUpGlobal);
      window.removeEventListener("touchend", handleMouseUpGlobal);
    };
  }, []);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-[#060606] relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-gold-primary/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold-primary mb-4">
            Transformations
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Before & After Gallery
          </h2>
          <div className="w-24 h-[1px] bg-gold-primary/40 mb-6" />
          <p className="text-gray-400 font-light max-w-xl text-sm leading-relaxed">
            Drag the comparison slider below to view the precision and detail of our gentlemen grooming transformations.
          </p>
        </div>

        {/* 1. Comparison Slider */}
        <div className="max-w-3xl mx-auto mb-24">
          <div
            ref={containerRef}
            className="relative h-[380px] sm:h-[500px] w-full overflow-hidden border border-gold-primary/20 select-none cursor-ew-resize"
            onMouseDown={() => { isDragging.current = true; }}
            onTouchStart={() => { isDragging.current = true; }}
            onMouseMove={(e) => { if (isDragging.current) handleMove(e.clientX); }}
            onTouchMove={(e) => { if (isDragging.current) handleMove(e.touches[0].clientX); }}
          >
            {/* After Image (Full background) */}
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=1200&auto=format&fit=crop"
                alt="After transformation"
                fill
                className="object-cover pointer-events-none"
              />
              <div className="absolute bottom-6 right-6 z-10 bg-gold-primary text-black text-xs uppercase tracking-widest font-extrabold px-3 py-1">
                After Look
              </div>
            </div>

            {/* Before Image (Overlayed with width clip) */}
            <div
              className="absolute inset-0 z-10"
              style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
            >
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop"
                alt="Before transformation"
                fill
                className="object-cover pointer-events-none filter grayscale-[30%] brightness-[75%]"
              />
              <div className="absolute bottom-6 left-6 z-20 bg-black/80 border border-white/10 text-white text-xs uppercase tracking-widest font-bold px-3 py-1">
                Before Cut
              </div>
            </div>

            {/* Slider Handle Line */}
            <div
              className="absolute top-0 bottom-0 w-[2px] bg-gold-primary z-20 shadow-[0_0_10px_#D4AF37]"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Handle Button */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-none bg-black border border-gold-primary flex items-center justify-center shadow-lg shadow-black/80 z-30">
                <MoveHorizontal className="h-4.5 w-4.5 text-gold-primary" />
              </div>
            </div>
          </div>
          <span className="text-[10px] text-center text-gray-500 uppercase tracking-widest mt-4 block">
            ← Drag the slider handle to compare style change →
          </span>
        </div>

        {/* 2. Masonry Gallery */}
        <div>
          <div className="flex flex-col items-center text-center mb-12">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-primary mb-2">
              Style Catalog
            </span>
            <h3 className="font-serif text-xl font-bold text-white uppercase tracking-wider">
              Signature Styles Cut by Our Barbers
            </h3>
          </div>

          <div className="masonry-grid">
            {galleryItems.map((item, idx) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                key={item.id}
                className="glass-card relative overflow-hidden group aspect-[4/5] border border-white/5"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-gold-primary text-[10px] font-bold uppercase tracking-widest mb-1">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-base font-bold text-white">
                    {item.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
