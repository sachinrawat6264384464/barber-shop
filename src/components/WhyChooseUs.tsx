"use client";

import React from "react";
import { ShieldCheck, Award, Flame, HeartHandshake, ShoppingBag, Users, UserCheck, CalendarDays, Scissors } from "lucide-react";
import { motion } from "framer-motion";

interface Feature {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

interface Stat {
  value: string;
  label: string;
  icon: React.ReactNode;
}

export default function WhyChooseUs() {
  const features: Feature[] = [
    {
      icon: <Award className="h-6 w-6 text-gold-primary" />,
      title: "Certified Master Barbers",
      desc: "Licensed barbers trained internationally to execute precision cuts and traditional straight razor shaves.",
    },
    {
      icon: <Flame className="h-6 w-6 text-gold-primary" />,
      title: "Luxury Lounge Experience",
      desc: "Relax in leather chairs, enjoy single malt whiskeys or specialty coffees, and listen to jazz in a dark cinematic space.",
    },
    {
      icon: <Scissors className="h-6 w-6 text-gold-primary" />,
      title: "Modern Premium Equipment",
      desc: "We utilize gold-plated clippers, custom hand shears, and sterilized surgical-grade straight edge razors.",
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-gold-primary" />,
      title: "Strict Hygiene Standards",
      desc: "Uncompromising cleanliness. Fresh capes for every client, and full UV-sanitizer sterilization for all steel tools.",
    },
    {
      icon: <HeartHandshake className="h-6 w-6 text-gold-primary" />,
      title: "Personalized Styling",
      desc: "We assess your hair texture, growth patterns, and head structure to tailor a style that naturally suits you.",
    },
    {
      icon: <ShoppingBag className="h-6 w-6 text-gold-primary" />,
      title: "Imported Premium Products",
      desc: "Bespoke styling waxes, organic pomades, and sandalwood oils curated from top international grooming brands.",
    },
  ];

  const stats: Stat[] = [
    {
      value: "25,000+",
      label: "Happy Customers",
      icon: <Users className="h-8 w-8 text-gold-primary/40 group-hover:text-gold-primary transition-colors" />,
    },
    {
      value: "15+",
      label: "Expert Barbers",
      icon: <UserCheck className="h-8 w-8 text-gold-primary/40 group-hover:text-gold-primary transition-colors" />,
    },
    {
      value: "10+",
      label: "Years Experience",
      icon: <CalendarDays className="h-8 w-8 text-gold-primary/40 group-hover:text-gold-primary transition-colors" />,
    },
    {
      value: "50,000+",
      label: "Haircuts Completed",
      icon: <Scissors className="h-8 w-8 text-gold-primary/40 group-hover:text-gold-primary transition-colors" />,
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-[#060606] relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold-primary/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Why Choose Us Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold-primary mb-4">
            The Elite Standard
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Why Choose APEX & CO.
          </h2>
          <div className="w-24 h-[1px] bg-gold-primary/40 mb-6" />
          <p className="text-gray-400 font-light max-w-xl text-sm leading-relaxed">
            We do not just cut hair; we sculpt confidence. Discover what makes us the preferred grooming lounge for the discerning gentleman.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-28">
          {features.map((feature, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              key={idx}
              className="glass-card p-8 border border-white/5 group relative"
            >
              {/* Highlight background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold-primary/0 to-gold-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="p-3 border border-gold-primary/20 bg-gold-primary/5 w-fit mb-6 relative z-10">
                {feature.icon}
              </div>

              <h3 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-3 relative z-10 group-hover:text-gold-primary transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-gray-400 text-xs font-light leading-relaxed relative z-10">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Statistics Bar */}
        <div className="relative border border-gold-primary/10 bg-[#090909]/80 backdrop-blur-md p-8 md:p-12 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-primary/30 to-transparent" />
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 relative z-10">
            {stats.map((stat, idx) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                key={idx}
                className="flex flex-col items-center text-center group"
              >
                <div className="mb-4">
                  {stat.icon}
                </div>
                
                {/* Count value */}
                <span className="font-serif text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight mb-2 block text-gold-gradient group-hover:scale-105 transition-transform duration-300">
                  {stat.value}
                </span>

                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
