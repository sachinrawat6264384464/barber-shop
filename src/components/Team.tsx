"use client";

import React from "react";
import Image from "next/image";
import { Star, Scissors } from "lucide-react";
import { InstagramIcon as Instagram, TwitterIcon as Twitter, LinkedinIcon as Linkedin } from "./BrandIcons";
import { motion } from "framer-motion";

interface Barber {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  rating: string;
  reviews: string;
  image: string;
  socials: { instagram: string; twitter: string; linkedin: string };
}

export default function Team() {
  const barbers: Barber[] = [
    {
      id: "barry",
      name: "Barry Vance",
      role: "Master Barber & Founder",
      experience: "12 Years Experience",
      specialty: "Classic Scissor Cuts, Straight Razor Shaves & Beard Artistry",
      rating: "5.0",
      reviews: "1,240 reviews",
      image: "/barber_barry.png",
      socials: { instagram: "#", twitter: "#", linkedin: "#" },
    },
    {
      id: "sarah",
      name: "Sarah Sterling",
      role: "Senior Hair Stylist",
      experience: "8 Years Experience",
      specialty: "Modern Pompadours, Creative Hair Coloring & Styling Advice",
      rating: "4.9",
      reviews: "950 reviews",
      image: "/barber_sarah.png",
      socials: { instagram: "#", twitter: "#", linkedin: "#" },
    },
    {
      id: "marcus",
      name: "Marcus Thorne",
      role: "Fade & Detail Specialist",
      experience: "6 Years Experience",
      specialty: "Skin Fades, Hair Tattoo Designs, Beard Sculpting",
      rating: "4.9",
      reviews: "780 reviews",
      image: "/barber_marcus.png",
      socials: { instagram: "#", twitter: "#", linkedin: "#" },
    },
  ];

  return (
    <section id="team" className="py-24 md:py-32 bg-[#060606] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-crimson-primary/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-20">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold-primary mb-4">
            Master Artisans
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Meet Our Barber Team
          </h2>
          <div className="w-24 h-[1px] bg-gold-primary/40 mb-6" />
          <p className="text-gray-400 font-light max-w-xl text-sm leading-relaxed">
            Our certified master stylists combine high fashion grooming with traditional attention to detail. Experience the elite standard.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {barbers.map((barber, index) => (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              key={barber.id}
              className="glass-card group overflow-hidden border border-white/5 relative"
            >
              {/* Photo Containment */}
              <div className="h-[420px] relative w-full overflow-hidden">
                <Image
                  src={barber.image}
                  alt={barber.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 object-top"
                />
                
                {/* Floating Social Icons */}
                <div className="absolute bottom-4 right-4 flex flex-col gap-2 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <a href={barber.socials.instagram} className="bg-black/80 hover:bg-gold-primary p-2 text-white hover:text-black border border-gold-primary/20 transition-all">
                    <Instagram className="h-4.5 w-4.5" />
                  </a>
                  <a href={barber.socials.twitter} className="bg-black/80 hover:bg-gold-primary p-2 text-white hover:text-black border border-gold-primary/20 transition-all">
                    <Twitter className="h-4.5 w-4.5" />
                  </a>
                  <a href={barber.socials.linkedin} className="bg-black/80 hover:bg-gold-primary p-2 text-white hover:text-black border border-gold-primary/20 transition-all">
                    <Linkedin className="h-4.5 w-4.5" />
                  </a>
                </div>

                {/* Left floating rating tag */}
                <div className="absolute top-4 left-4 bg-black/85 border border-gold-primary/30 py-1.5 px-3 flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-gold-primary text-gold-primary" />
                  <span className="text-xs font-bold text-white">{barber.rating}</span>
                </div>
              </div>

              {/* Text Info */}
              <div className="p-6 border-t border-gold-primary/10">
                <p className="text-[10px] uppercase font-bold tracking-widest text-gold-primary mb-1">
                  {barber.role}
                </p>
                <h3 className="font-serif text-xl font-bold text-white group-hover:text-gold-primary transition-colors duration-300 mb-2">
                  {barber.name}
                </h3>
                
                <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-semibold mb-4 uppercase tracking-wider">
                  <Scissors className="h-3.5 w-3.5 text-gold-primary/50" />
                  <span>{barber.experience}</span>
                  <span>•</span>
                  <span className="text-gray-500 font-normal">{barber.reviews}</span>
                </div>

                <p className="text-gray-400 text-xs font-light leading-relaxed min-h-[40px]">
                  {barber.specialty}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
