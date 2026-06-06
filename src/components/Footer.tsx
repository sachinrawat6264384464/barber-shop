"use client";

import React, { useState } from "react";
import { Scissors, ArrowRight, Check } from "lucide-react";
import { InstagramIcon as Instagram, FacebookIcon as Facebook, YoutubeIcon as Youtube } from "./BrandIcons";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
      setEmail("");
      setTimeout(() => setStatus("idle"), 3000);
    }, 1500);
  };

  return (
    <footer className="bg-[#040404] border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          {/* Brand Info (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <a href="#" className="flex items-center gap-2 group w-fit">
              <div className="p-2 rounded-full border border-gold-primary/30 group-hover:border-gold-primary transition-all">
                <Scissors className="h-5 w-5 text-gold-primary" />
              </div>
              <span className="font-serif font-bold text-xl tracking-widest text-gold-primary">
                APEX <span className="text-white">& CO.</span>
              </span>
            </a>
            <p className="text-gray-400 text-xs font-light leading-relaxed max-w-sm">
              Crafting confidence since 2016. APEX & CO. is New York&apos;s premier men&apos;s styling lounge, delivering precision craftsmanship, traditional barber heritage, and bespoke modern style.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 rounded-none border border-white/10 hover:border-gold-primary text-gray-500 hover:text-gold-primary flex items-center justify-center transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-none border border-white/10 hover:border-gold-primary text-gray-500 hover:text-gold-primary flex items-center justify-center transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-none border border-white/10 hover:border-gold-primary text-gray-500 hover:text-gold-primary flex items-center justify-center transition-colors">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links (2.5 Cols) */}
          <div className="lg:col-span-2.5 flex flex-col gap-5">
            <h4 className="font-serif text-xs font-bold text-white uppercase tracking-widest border-l-2 border-gold-primary pl-2.5">
              Lounge Navigator
            </h4>
            <ul className="flex flex-col gap-3 text-xs font-light text-gray-400">
              <li><a href="#about" className="hover:text-gold-primary transition-colors">Our Legacy</a></li>
              <li><a href="#services" className="hover:text-gold-primary transition-colors">Grooming Menu</a></li>
              <li><a href="#team" className="hover:text-gold-primary transition-colors">Master Artisans</a></li>
              <li><a href="#pricing" className="hover:text-gold-primary transition-colors">Rates & Packages</a></li>
              <li><a href="#gallery" className="hover:text-gold-primary transition-colors">Before & After</a></li>
              <li><a href="#memberships" className="hover:text-gold-primary transition-colors">Elite Club Plans</a></li>
            </ul>
          </div>

          {/* Services Quicklist (2.5 Cols) */}
          <div className="lg:col-span-2.5 flex flex-col gap-5">
            <h4 className="font-serif text-xs font-bold text-white uppercase tracking-widest border-l-2 border-gold-primary pl-2.5">
              Grooming Menu
            </h4>
            <ul className="flex flex-col gap-3 text-xs font-light text-gray-400">
              <li><a href="#services" className="hover:text-gold-primary transition-colors">Signature Haircut</a></li>
              <li><a href="#services" className="hover:text-gold-primary transition-colors">Bespoke Beard Trim</a></li>
              <li><a href="#services" className="hover:text-gold-primary transition-colors">Scissor Styling</a></li>
              <li><a href="#services" className="hover:text-gold-primary transition-colors">Hot Towel Razor Shave</a></li>
              <li><a href="#services" className="hover:text-gold-primary transition-colors">Facial Detox Peel</a></li>
              <li><a href="#services" className="hover:text-gold-primary transition-colors">Wedding Groom Pack</a></li>
            </ul>
          </div>

          {/* Newsletter subscription (3 Cols) */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            <h4 className="font-serif text-xs font-bold text-white uppercase tracking-widest border-l-2 border-gold-primary pl-2.5">
              The Styling Journal
            </h4>
            <p className="text-gray-400 text-xs font-light leading-relaxed">
              Subscribe to receive private invitations to exclusive styling events, special retail product drops, and grooming journal updates.
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Inscribe email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black border border-white/10 px-4 py-3 text-xs focus:border-gold-primary focus:outline-none transition-all text-white rounded-none pr-10"
                />
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gold-primary hover:text-white transition-colors"
                  aria-label="Subscribe"
                >
                  {status === "success" ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </button>
              </div>
              {status === "success" && (
                <span className="text-[10px] text-green-500 font-medium">Successfully subscribed! Welcome.</span>
              )}
            </form>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-gray-500 uppercase tracking-widest font-semibold">
          <span>
            © {new Date().getFullYear()} APEX & CO. Grooming Lounge. All Rights Reserved.
          </span>
          <span className="flex items-center gap-1.5">
            <span>Designed for Gentlemen</span>
            <span className="w-1.5 h-1.5 bg-gold-primary rounded-full" />
            <span>Tactical Modern UI</span>
          </span>
        </div>

      </div>
    </footer>
  );
}
