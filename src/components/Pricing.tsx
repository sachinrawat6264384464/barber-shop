"use client";

import React, { useState } from "react";
import { Check, Star } from "lucide-react";
import { motion } from "framer-motion";

interface PricingTier {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  recommended: boolean;
  ctaText: string;
}

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<"session" | "membership">("session");

  const sessionTiers: PricingTier[] = [
    {
      id: "basic",
      name: "Basic Grooming",
      price: "$45",
      description: "Essential cut and clean for the busy modern gentleman.",
      features: [
        "Signature Scissor/Clipper Cut",
        "Classic Shampoo Wash & Cleanse",
        "Premium Styling Pomade or Matte Clay",
        "Warm Neck Hot Towel Finish",
      ],
      recommended: false,
      ctaText: "Select Basic Package",
    },
    {
      id: "premium",
      name: "Premium Grooming",
      price: "$75",
      description: "Our core styling package with beard sculpt and shave.",
      features: [
        "Signature Scissor/Clipper Cut",
        "Bespoke Beard Scissoring & Lineup",
        "Hot Towel Lather Straight Razor Finish",
        "Shampoo Wash & Scalp Massage",
        "Styling + Styling Product Guide",
      ],
      recommended: false,
      ctaText: "Select Premium Package",
    },
    {
      id: "vip",
      name: "The VIP Lounge",
      price: "$110",
      description: "The ultimate full-treatment self-care grooming experience.",
      features: [
        "Signature Scissor/Clipper Cut",
        "Bespoke Beard Trim + Oil Treatment",
        "Charcoal Facial Detox Peel Mask",
        "Hot Towel Shave with Aloe Hydration",
        "Scalp Massage + Hair Conditioning Spa",
        "Complimentary Premium Single Malt/Coffee",
      ],
      recommended: true,
      ctaText: "Select VIP Package",
    },
    {
      id: "wedding",
      name: "Royal Wedding Groom",
      price: "$220",
      description: "Indulge in absolute royalty on your special big day.",
      features: [
        "Access to Private VIP Dressing Chamber",
        "Signature Haircut & Deep Scalp Spa",
        "Premium Beard Sculpting & Razor Line",
        "Face Mask + Charcoal Detoxing + Serum",
        "Essential Hand Grooming & Massage",
        "Top-Shelf Whiskey + Personalized Gift",
      ],
      recommended: false,
      ctaText: "Select Wedding Package",
    },
  ];

  const membershipTiers: PricingTier[] = [
    {
      id: "silver-member",
      name: "Silver Club",
      price: "$89",
      description: "Includes 2 fresh haircuts monthly to keep your fade sharp.",
      features: [
        "2 Signature Haircuts Per Month",
        "Unlimited Complimentary Neck Trims",
        "10% Off Grooming Products",
        "Priority Online Booking Slots",
      ],
      recommended: false,
      ctaText: "Join Silver Club",
    },
    {
      id: "gold-member",
      name: "Gold Elite",
      price: "$149",
      description: "Unlimited haircuts and styling to maintain absolute styling perfection.",
      features: [
        "Unlimited Haircuts + Hot Towels",
        "2 Beard Sculpting Details Per Month",
        "15% Off All Grooming Retail",
        "VIP Lounge Lounge Fast Check-in",
        "Complimentary Beer, Espresso, or Whiskey",
      ],
      recommended: true,
      ctaText: "Join Gold Elite",
    },
    {
      id: "platinum-member",
      name: "VIP Platinum",
      price: "$249",
      description: "Complete grooming lifestyle subscription for the elite gentleman.",
      features: [
        "Unlimited Haircuts, Shaves & Trims",
        "Unlimited Facial Spa & Steam Treatments",
        "25% Off All Grooming Retail Products",
        "Full Priority VIP Private Room Booking",
        "Bring 1 Guest Free Monthly (Cut Only)",
        "Complimentary Bottle of Beard Elixir",
      ],
      recommended: false,
      ctaText: "Join VIP Platinum",
    },
  ];

  const activeTiers = billingCycle === "session" ? sessionTiers : membershipTiers;

  return (
    <section id="pricing" className="py-24 md:py-32 bg-[#090909] relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold-primary/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold-primary mb-4">
            Luxury Rates
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Bespoke Pricing Plans
          </h2>
          <div className="w-24 h-[1px] bg-gold-primary/40 mb-6" />
          <p className="text-gray-400 font-light max-w-xl text-sm leading-relaxed">
            Choose a single session package or enroll in our exclusive luxury membership club for routine master styling.
          </p>

          {/* Pricing Toggle */}
          <div className="flex items-center gap-2 mt-10 border border-gold-primary/20 p-1.5 bg-[#060606]">
            <button
              onClick={() => setBillingCycle("session")}
              className={`px-6 py-2 text-xs uppercase tracking-widest font-bold transition-all duration-300 ${
                billingCycle === "session"
                  ? "bg-gold-primary text-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Session Packages
            </button>
            <button
              onClick={() => setBillingCycle("membership")}
              className={`px-6 py-2 text-xs uppercase tracking-widest font-bold transition-all duration-300 ${
                billingCycle === "membership"
                  ? "bg-gold-primary text-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Monthly Clubs
            </button>
          </div>
        </div>

        {/* Pricing Grid */}
        <div className={`grid grid-cols-1 gap-8 ${
          billingCycle === "session" 
            ? "md:grid-cols-2 lg:grid-cols-4" 
            : "md:grid-cols-3 max-w-5xl mx-auto"
        }`}>
          {activeTiers.map((tier, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              key={tier.id}
              className={`glass-card flex flex-col justify-between p-8 relative ${
                tier.recommended 
                  ? "border-gold-primary shadow-lg shadow-gold-primary/5 ring-1 ring-gold-primary/30 z-10 scale-102 lg:scale-105" 
                  : "border-white/5"
              }`}
            >
              {tier.recommended && (
                <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-gold-primary text-black text-[9px] uppercase tracking-widest font-extrabold py-1 px-4 flex items-center gap-1.5">
                  <Star className="h-3 w-3 fill-black text-black" />
                  Recommended
                </div>
              )}

              <div>
                <h3 className="font-serif text-lg font-bold text-white mb-2 uppercase tracking-wide">
                  {tier.name}
                </h3>
                <p className="text-gray-400 text-xs font-light leading-relaxed min-h-[36px] mb-6">
                  {tier.description}
                </p>

                {/* Price Display */}
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="font-serif text-4xl font-black text-white">{tier.price}</span>
                  <span className="text-gray-500 text-xs">
                    {billingCycle === "session" ? "/session" : "/month"}
                  </span>
                </div>

                <div className="h-[1px] bg-white/5 mb-8" />

                {/* Features List */}
                <ul className="flex flex-col gap-4 mb-10">
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex gap-3 items-start text-xs font-light">
                      <Check className="h-4.5 w-4.5 text-gold-primary shrink-0 mt-0.5" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <a
                  href="#booking"
                  className={`w-full text-center py-3.5 text-xs uppercase tracking-widest font-bold block ${
                    tier.recommended
                      ? "gold-filled-btn"
                      : "gold-outline-btn"
                  }`}
                >
                  {tier.ctaText}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
