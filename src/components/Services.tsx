"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Clock, CalendarRange } from "lucide-react";
import { motion } from "framer-motion";

interface Service {
  id: string;
  name: string;
  price: string;
  duration: string;
  description: string;
  image: string;
  category: "hair" | "grooming" | "packages";
}

export default function Services() {
  const [activeTab, setActiveTab] = useState<"all" | "hair" | "grooming" | "packages">("all");

  const services: Service[] = [
    {
      id: "haircut",
      name: "Signature Haircut",
      price: "$50",
      duration: "45 Mins",
      description: "Precision shear and clipper cutting tailored to your head shape, including a relaxing hot towel finish and style consultation.",
      image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=600&auto=format&fit=crop",
      category: "hair",
    },
    {
      id: "beard-trim",
      name: "Bespoke Beard Trim",
      price: "$35",
      duration: "30 Mins",
      description: "Detailed beard shaping, clipper trim, straight razor alignment, finished with premium sandlewood beard oil and balm.",
      image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=600&auto=format&fit=crop",
      category: "grooming",
    },
    {
      id: "hair-styling",
      name: "Luxury Hair Styling",
      price: "$30",
      duration: "25 Mins",
      description: "Blow-dry styling, texturizing, and custom product application using imported premium pomades, clays, or sprays.",
      image: "https://images.unsplash.com/photo-1605497746444-ac9da58d7c49?q=80&w=600&auto=format&fit=crop",
      category: "hair",
    },
    {
      id: "hair-wash",
      name: "Revitalizing Hair Wash",
      price: "$20",
      duration: "15 Mins",
      description: "Deep cleansing scalp wash with charcoal shampoo, stimulating head massage, and custom botanical conditioner.",
      image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=600&auto=format&fit=crop",
      category: "hair",
    },
    {
      id: "hair-spa",
      name: "Premium Hair Spa",
      price: "$60",
      duration: "45 Mins",
      description: "Deep conditioning steam treatment, hair clay wrap, and intensive massage designed to strengthen roots and hydrate scalp.",
      image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=600&auto=format&fit=crop",
      category: "hair",
    },
    {
      id: "facial-treatment",
      name: "Facial Detox Treatment",
      price: "$65",
      duration: "50 Mins",
      description: "Charcoal peel mask, warm facial steam, volcanic scrub, cooling jade stone massage, and anti-aging hydration seal.",
      image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600&auto=format&fit=crop",
      category: "grooming",
    },
    {
      id: "hair-coloring",
      name: "Creative Hair Coloring",
      price: "$80",
      duration: "90 Mins",
      description: "Natural gray coverage, custom highlight tips, or complete bleach and tone. Consult with our expert colorist.",
      image: "https://images.unsplash.com/photo-1620331702289-448a6ebc6856?q=80&w=600&auto=format&fit=crop",
      category: "hair",
    },
    {
      id: "kids-haircut",
      name: "Young Gentlemen's Cut",
      price: "$35",
      duration: "30 Mins",
      description: "Precision haircutting for boys under 12, creating a cool look, complete with a complimentary beverage.",
      image: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?q=80&w=600&auto=format&fit=crop",
      category: "hair",
    },
    {
      id: "premium-grooming",
      name: "The Apex Premium Package",
      price: "$120",
      duration: "90 Mins",
      description: "Signature Haircut, Bespoke Beard Trim, Revitalizing Hair Wash, and Charcoal Facial Detox Peel. Our top seller.",
      image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=600&auto=format&fit=crop",
      category: "packages",
    },
    {
      id: "wedding-groom",
      name: "Royal Wedding Groom Package",
      price: "$250",
      duration: "150 Mins",
      description: "Exclusive use of VIP room. Signature cut, hot towel shave, facial, manicure, styling wax, and glass of single malt whiskey.",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&auto=format&fit=crop",
      category: "packages",
    },
  ];

  const filteredServices = activeTab === "all" 
    ? services 
    : services.filter(s => s.category === activeTab);

  const tabs = [
    { id: "all", label: "All Services" },
    { id: "hair", label: "Hair & Cut" },
    { id: "grooming", label: "Shaves & Skin" },
    { id: "packages", label: "VIP Packages" },
  ];

  return (
    <section id="services" className="py-24 md:py-32 relative bg-[#090909]">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-primary/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold-primary mb-4">
            Bespoke Grooming
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Services & Custom Treatments
          </h2>
          <div className="w-24 h-[1px] bg-gold-primary/40 mb-6" />
          <p className="text-gray-400 font-light max-w-xl text-sm leading-relaxed">
            Select from our curation of premium services. Each treatment combines timeless barber techniques with the finest products.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex justify-center flex-wrap gap-2 mb-16 border-b border-white/5 pb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as "all" | "hair" | "grooming" | "packages")}
              className={`px-6 py-2.5 text-xs uppercase tracking-widest font-semibold transition-all duration-300 rounded-none focus:outline-none ${
                activeTab === tab.id
                  ? "bg-gold-primary text-black font-bold shadow-md shadow-gold-primary/20"
                  : "bg-transparent text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              key={service.id}
              className={`glass-card flex flex-col justify-between overflow-hidden relative group h-[450px] ${
                service.id === "wedding-groom" || service.id === "premium-grooming"
                  ? "border-gold-primary/30 ring-1 ring-gold-primary/10"
                  : ""
              }`}
            >
              {/* Highlight Tag for packages */}
              {service.category === "packages" && (
                <div className="absolute top-4 right-4 z-20 bg-gold-primary text-black font-bold text-[9px] uppercase tracking-widest px-3 py-1">
                  Popular Offer
                </div>
              )}

              {/* Service Image */}
              <div className="h-[200px] w-full relative overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-black/30" />
              </div>

              {/* Card Details */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex items-baseline justify-between mb-2">
                    <h3 className="font-serif text-lg font-bold text-white group-hover:text-gold-primary transition-colors">
                      {service.name}
                    </h3>
                    <span className="text-gold-primary font-serif font-black text-xl ml-2">
                      {service.price}
                    </span>
                  </div>
                  
                  {/* Duration Tag */}
                  <div className="flex items-center gap-1.5 text-[10px] text-gray-400 uppercase tracking-widest mb-4">
                    <Clock className="h-3.5 w-3.5 text-gold-primary/60" />
                    <span>{service.duration}</span>
                  </div>

                  <p className="text-gray-400 font-light text-xs leading-relaxed line-clamp-3">
                    {service.description}
                  </p>
                </div>

                <div className="pt-6">
                  <a
                    href="#booking"
                    className="w-full gold-outline-btn py-2.5 rounded-none text-[10px] uppercase tracking-widest font-bold flex items-center justify-center gap-2 group-hover:bg-gold-primary group-hover:text-black"
                  >
                    <CalendarRange className="h-3.5 w-3.5" />
                    Book Now
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
