"use client";

import React from "react";
import Image from "next/image";
import { Award, Sparkles, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const highlights = [
    {
      icon: <Award className="h-6 w-6 text-gold-primary" />,
      title: "Master Craftsmanship",
      desc: "Our barbers are internationally trained artisans dedicated to precision.",
    },
    {
      icon: <Clock className="h-6 w-6 text-gold-primary" />,
      title: "10+ Years of Excellence",
      desc: "Providing luxury male grooming and bespoke styling since 2016.",
    },
    {
      icon: <Sparkles className="h-6 w-6 text-gold-primary" />,
      title: "Premium Ambiance",
      desc: "A classic lounge environment equipped with top-tier amenities and a private bar.",
    },
  ];

  return (
    <section id="about" className="py-24 md:py-32 relative bg-[#060606] overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold-primary/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Images Grid (Left Column - 5 Cols) */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 relative">
            <div className="absolute -inset-4 border border-gold-primary/10 -z-10 m-4 rounded-none hidden sm:block" />
            
            {/* Main Interior Image */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="col-span-12 relative h-[300px] sm:h-[400px] overflow-hidden border border-gold-primary/20"
            >
              <Image
                src="/barber_interior.png"
                alt="Luxury Barber Shop Interior"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="font-serif text-xs uppercase tracking-widest text-gold-primary">Bespoke Lounge</p>
                <h4 className="font-serif text-lg font-bold text-white">The Apex Lounge Area</h4>
              </div>
            </motion.div>

            {/* Sub Lifestyle Image */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="col-span-7 relative h-[200px] overflow-hidden border border-gold-primary/20 mt-4"
            >
              <Image
                src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=600&auto=format&fit=crop"
                alt="Lifestyle grooming"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/30" />
            </motion.div>

            {/* Experience Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="col-span-5 bg-gradient-to-br from-gold-primary to-gold-dark p-6 flex flex-col justify-center items-center text-center mt-4 border border-white/10"
            >
              <span className="font-serif text-4xl sm:text-5xl font-black text-black">10+</span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-black mt-2">
                Years of Heritage
              </span>
            </motion.div>
          </div>

          {/* Text Content (Right Column - 6 Cols) */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold-primary mb-4 block">
              Our Legacy
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
              Redefining the Gentlemen&apos;s Grooming Standard
            </h2>
            <p className="text-gray-300 font-light leading-relaxed mb-8 text-sm md:text-base">
              Founded in 2016, APEX & CO. was established with a singular mission: to merge the time-honored heritage of classic barbering with modern, high-fashion styling. We believe that a haircut is not just a routine, but a luxury ritual. 
            </p>
            <p className="text-gray-400 font-light leading-relaxed mb-10 text-sm">
              Our spacious lounge provides an sanctuary of masculinity, combining custom leather barber chairs, complimentary premium beverages, and private styling chambers. From the exact angle of the blade to the soothing hot towel wrap, every detail is engineered for your ultimate satisfaction.
            </p>

            {/* Highlights list */}
            <div className="flex flex-col gap-6 w-full">
              {highlights.map((item, index) => (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  key={index} 
                  className="flex gap-4 items-start"
                >
                  <div className="p-2 border border-gold-primary/20 bg-gold-primary/5">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-white uppercase tracking-wider mb-1">
                      {item.title}
                    </h4>
                    <p className="text-gray-400 text-xs font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
