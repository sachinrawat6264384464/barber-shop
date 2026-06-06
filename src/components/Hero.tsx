"use client";

import React from "react";
import { Calendar, Compass, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Dark Vignette */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 animate-[subtle-zoom_20s_ease-out_infinite]"
        style={{ backgroundImage: `url('/hero_bg.png')` }}
      />
      
      {/* Overlay Gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#060606] via-transparent to-black/50 z-10" />

      {/* Luxury gold dust particles effect / subtle glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-primary/5 rounded-full filter blur-[120px] pointer-events-none z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-crimson-primary/5 rounded-full filter blur-[120px] pointer-events-none z-10" />

      <div className="relative z-20 max-w-7xl w-full mx-auto px-6 flex flex-col items-start justify-center h-full">
        {/* Animated Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-2 border border-gold-primary/20 bg-gold-primary/5 px-4 py-1.5 mb-6 backdrop-blur-sm"
        >
          <span className="w-1.5 h-1.5 bg-gold-primary rounded-full animate-ping" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold-primary">
            EST. 2016 • THE ART OF GROOMING
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-6 max-w-4xl leading-[1.1]"
        >
          Crafting <span className="text-gold-gradient block md:inline">Confidence</span> <br />
          Through <span className="relative">
            Style
            <span className="absolute bottom-1 md:bottom-2 left-0 w-full h-[2px] bg-gradient-to-r from-gold-primary via-gold-light to-transparent" />
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-gray-300 text-sm md:text-lg max-w-xl mb-10 leading-relaxed font-light tracking-wide"
        >
          Experience premier barbering tailored for the modern gentleman. 
          Indulge in precision haircuts, custom beard sculpts, and luxury hot-towel treatment.
        </motion.p>

        {/* Premium CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <a
            href="#booking"
            className="gold-filled-btn px-8 py-4 rounded-none text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 group"
          >
            <Calendar className="h-4.5 w-4.5 group-hover:scale-110 transition-transform" />
            Book Appointment
          </a>
          <a
            href="#services"
            className="gold-outline-btn px-8 py-4 rounded-none text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2"
          >
            <Compass className="h-4.5 w-4.5" />
            View Services
          </a>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 flex flex-wrap items-center gap-8 border-t border-white/5 pt-8 w-full max-w-2xl text-gray-400 text-xs"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-gold-primary" />
            <span>100% Certified Master Barbers</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-gold-primary" />
            <span>Premium Imported Products Only</span>
          </div>
        </motion.div>
      </div>

      {/* Floating Animated Scroll Prompt */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-gray-500">
          Scroll Down
        </span>
        <div className="w-[18px] h-[30px] rounded-full border border-gold-primary/30 flex justify-center p-[4px]">
          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-[4px] h-[6px] rounded-full bg-gold-primary"
          />
        </div>
      </div>
    </section>
  );
}
