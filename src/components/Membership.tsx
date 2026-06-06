"use client";

import React, { useState } from "react";
import { Shield, Sparkles, Star, Gem, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

interface Benefit {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

interface Plan {
  id: string;
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  badge?: string;
  icon: React.ReactNode;
  benefits: string[];
}

export default function Membership() {
  const [isAnnual, setIsAnnual] = useState(false);

  const perks: Benefit[] = [
    {
      icon: <Star className="h-5 w-5 text-gold-primary" />,
      title: "Priority Booking",
      desc: "Instant access to peak weekend slots. Jump ahead of standard reservations.",
    },
    {
      icon: <Gem className="h-5 w-5 text-gold-primary" />,
      title: "VIP Lounge Access",
      desc: "Complimentary bar access with premium spirits, quiet workspaces, and leather recliners.",
    },
    {
      icon: <Sparkles className="h-5 w-5 text-gold-primary" />,
      title: "Free Grooming Sessions",
      desc: "Complimentary neck cleanses and styling consultations in between your main appointments.",
    },
    {
      icon: <Shield className="h-5 w-5 text-gold-primary" />,
      title: "Product Discounts",
      desc: "Save 15% to 25% on our full catalog of imported grooming waxes, beard oils, and face wash.",
    },
  ];

  const plans: Plan[] = [
    {
      id: "gentleman",
      name: "Gentleman's Pass",
      monthlyPrice: 65,
      yearlyPrice: 600,
      icon: <Star className="h-6 w-6 text-gold-primary" />,
      benefits: [
        "1 Signature Haircut Per Month",
        "1 Beard Grooming & Trim Per Month",
        "Priority Online Booking Slot",
        "10% Retail Store Discount",
        "Complimentary Espresso / Soda",
      ],
    },
    {
      id: "elite",
      name: "Elite Club",
      monthlyPrice: 120,
      yearlyPrice: 1100,
      badge: "Most Popular",
      icon: <Sparkles className="h-6 w-6 text-gold-primary" />,
      benefits: [
        "Unlimited Signature Haircuts",
        "2 Beard Sculpting Details Per Month",
        "Priority Booking with Fast Pass",
        "15% Retail Store Discount",
        "VIP Lounge Access & 1 Free Drink",
        "Free Neck & Side Burns Cleanups",
      ],
    },
    {
      id: "royal",
      name: "Royal Society",
      monthlyPrice: 200,
      yearlyPrice: 1800,
      badge: "Bespoke",
      icon: <Gem className="h-6 w-6 text-gold-primary" />,
      benefits: [
        "Unlimited Haircuts, Shaves & Trims",
        "Unlimited Hot Towels & Face Massages",
        "Guaranteed Next-Day Booking Slots",
        "25% Retail Store Discount",
        "VIP Lounge Access + Bring 1 Guest",
        "Free Grooming Gift (Sandalwood Oil)",
      ],
    },
  ];

  return (
    <section id="memberships" className="py-24 md:py-32 bg-[#090909] relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-gold-primary/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-20">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold-primary mb-4">
            Exclusive Club
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Membership Plans
          </h2>
          <div className="w-24 h-[1px] bg-gold-primary/40 mb-6" />
          <p className="text-gray-400 font-light max-w-xl text-sm leading-relaxed">
            Elevate your styling routine. Join the APEX Elite Club to unlock priority booking, luxury lounge access, and unlimited trims.
          </p>

          {/* Toggle button */}
          <div className="flex items-center gap-4 mt-8">
            <span className={`text-xs uppercase tracking-wider font-bold ${!isAnnual ? "text-white" : "text-gray-500"}`}>
              Bill Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="w-14 h-7 rounded-full bg-white/5 border border-gold-primary/30 p-1 transition-colors relative flex items-center"
              aria-label="Toggle Billing Cycle"
            >
              <motion.div
                layout
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="w-4.5 h-4.5 bg-gold-primary rounded-none"
                style={{ marginLeft: isAnnual ? "26px" : "0px" }}
              />
            </button>
            <span className={`text-xs uppercase tracking-wider font-bold ${isAnnual ? "text-white" : "text-gray-500"}`}>
              Bill Annually <span className="text-[10px] text-gold-primary font-medium">(Save 15%)</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Membership card details (Left 5 columns) */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <h3 className="font-serif text-2xl font-bold text-white mb-4 uppercase tracking-wide">
                Membership Benefits
              </h3>
              <p className="text-gray-400 font-light text-xs leading-relaxed">
                As a member of APEX & CO., you enjoy a grooming lifestyle designed around luxury, convenience, and priority treatment.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              {perks.map((perk, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="p-2 border border-gold-primary/20 bg-gold-primary/5 shrink-0">
                    {perk.icon}
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-white uppercase tracking-wider mb-1">
                      {perk.title}
                    </h4>
                    <p className="text-gray-400 text-xs font-light leading-relaxed">
                      {perk.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Membership card designs (Right 7 columns) */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan, idx) => {
              const activePrice = isAnnual ? plan.yearlyPrice : plan.monthlyPrice;
              return (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.05 }}
                  key={plan.id}
                  className={`glass-card p-6 flex flex-col justify-between relative ${
                    plan.id === "elite"
                      ? "border-gold-primary ring-1 ring-gold-primary/20 scale-102 z-10"
                      : "border-white/5"
                  }`}
                >
                  {plan.badge && (
                    <div className="absolute top-4 right-4 bg-gold-primary text-black font-extrabold text-[8px] uppercase tracking-widest px-2.5 py-0.5">
                      {plan.badge}
                    </div>
                  )}

                  <div>
                    <div className="mb-4">
                      {plan.icon}
                    </div>

                    <h4 className="font-serif text-base font-bold text-white uppercase tracking-wide mb-2">
                      {plan.name}
                    </h4>

                    {/* Price display */}
                    <div className="flex items-baseline gap-0.5 mb-6">
                      <span className="font-serif text-2xl font-black text-white">${activePrice}</span>
                      <span className="text-gray-500 text-[10px]">
                        {isAnnual ? "/year" : "/month"}
                      </span>
                    </div>

                    <div className="h-[1px] bg-white/5 mb-6" />

                    <ul className="flex flex-col gap-3 mb-8">
                      {plan.benefits.map((benefit, bIdx) => (
                        <li key={bIdx} className="flex gap-2 items-start text-[10px] font-light">
                          <CheckCircle className="h-3.5 w-3.5 text-gold-primary shrink-0 mt-0.5" />
                          <span className="text-gray-300">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <a
                      href="#booking"
                      className={`w-full text-center py-2.5 text-[9px] uppercase tracking-widest font-bold block ${
                        plan.id === "elite"
                          ? "gold-filled-btn"
                          : "gold-outline-btn"
                      }`}
                    >
                      Subscribe Plan
                    </a>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
