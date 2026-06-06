"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight, Play, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  rating: number;
  content: string;
  image: string;
  videoUrl?: string;
  serviceReceived: string;
}

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Arthur Pendelton",
      role: "Corporate Executive",
      rating: 5,
      content: "APEX & CO. is in a league of its own. The VIP Lounge package was the most relaxing 90 minutes of my week. Barry is a true craftsman. The fade is razor-sharp and the hot towel massage is rejuvenating. Truly world-class.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop",
      serviceReceived: "The VIP Lounge Package",
    },
    {
      id: 2,
      name: "Christian Bale",
      role: "Creative Director",
      rating: 5,
      content: "The level of attention to detail here is incredible. I've visited top barbers in London and Milan, but Sarah's scissor work is unmatched. The atmosphere is quiet, dark, and extremely masculine. The whiskey is a premium touch.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop",
      videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-barber-styling-a-mans-hair-in-a-salon-43093-large.mp4",
      serviceReceived: "Signature Haircut & Styling",
    },
    {
      id: 3,
      name: "Liam O'Connor",
      role: "Software Architect",
      rating: 5,
      content: "I started coming here for a standard beard trim and ended up signing up for the Gold Elite membership. Marcus is a wizard with lines and taper. Highly hygienic, professional, and consistent every single time.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop",
      serviceReceived: "Bespoke Beard Sculpting",
    },
  ];

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="py-24 md:py-32 bg-[#090909] relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-gold-primary/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold-primary mb-4">
            Guest Journal
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Real Customer Reviews
          </h2>
          <div className="w-24 h-[1px] bg-gold-primary/40 mb-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
          
          {/* Video Testimonial Preview (Left 5 Cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full aspect-[4/5] max-w-[340px] border border-gold-primary/20 bg-black group overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=500&auto=format&fit=crop"
                alt="Video testimonial cover"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-[65%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              
              {/* Play Button Overlay */}
              <button
                onClick={() => setIsVideoOpen(true)}
                className="absolute inset-0 flex flex-col items-center justify-center gap-3 z-20 group"
              >
                <div className="w-16 h-16 rounded-full bg-gold-primary text-black flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-lg shadow-gold-primary/20">
                  <Play className="h-6 w-6 fill-black ml-1 text-black" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-white">
                  Watch Video Review
                </span>
              </button>

              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-serif text-sm font-semibold text-white">Christian Bale</p>
                <p className="text-[10px] text-gold-primary uppercase tracking-widest mt-0.5">Creative Director</p>
              </div>
            </div>
          </div>

          {/* Text Review Carousel (Right 7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center min-h-[380px]">
            <Quote className="h-12 w-12 text-gold-primary/20 mb-6 shrink-0" />
            
            <div className="relative overflow-hidden h-[240px] sm:h-[180px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 25 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -25 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 flex flex-col justify-between"
                >
                  <div>
                    {/* Star ratings */}
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-gold-primary text-gold-primary" />
                      ))}
                    </div>

                    <p className="text-gray-300 font-light text-sm sm:text-base leading-relaxed italic">
                      &ldquo;{testimonials[currentIndex].content}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center gap-4 border-t border-white/5 pt-4">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gold-primary/20">
                      <Image
                        src={testimonials[currentIndex].image}
                        alt={testimonials[currentIndex].name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
                        {testimonials[currentIndex].name}
                      </h4>
                      <p className="text-[10px] text-gray-400 mt-0.5">
                        {testimonials[currentIndex].role} • <span className="text-gold-primary font-medium">{testimonials[currentIndex].serviceReceived}</span>
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center gap-3 mt-8">
              <button
                onClick={handlePrev}
                className="p-3 border border-white/5 hover:border-gold-primary text-gray-400 hover:text-gold-primary transition-all rounded-none"
                aria-label="Previous Review"
              >
                <ChevronLeft className="h-4.5 w-4.5" />
              </button>
              <button
                onClick={handleNext}
                className="p-3 border border-white/5 hover:border-gold-primary text-gray-400 hover:text-gold-primary transition-all rounded-none"
                aria-label="Next Review"
              >
                <ChevronRight className="h-4.5 w-4.5" />
              </button>
              <span className="text-gray-500 text-xs tracking-widest ml-4 font-mono">
                0{currentIndex + 1} / 0{testimonials.length}
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Video Modal Overlay */}
      <AnimatePresence>
        {isVideoOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsVideoOpen(false)}
              className="absolute inset-0 bg-black/95 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-3xl aspect-video border border-gold-primary/30 z-10"
            >
              {/* Play video or show mockup */}
              <iframe
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Cinematic Barber Video Testimonial"
                className="w-full h-full"
                allow="autoplay"
                allowFullScreen
              />
              <button
                onClick={() => setIsVideoOpen(false)}
                className="absolute -top-10 right-0 text-white hover:text-gold-primary font-bold text-xs uppercase tracking-widest flex items-center gap-1.5"
              >
                Close Window [X]
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
