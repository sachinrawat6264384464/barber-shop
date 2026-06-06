"use client";

import React, { useState, useEffect } from "react";
import { Phone, MessageSquare, Send, CheckCircle, Clock } from "lucide-react";
import { InstagramIcon as Instagram, FacebookIcon as Facebook, YoutubeIcon as Youtube } from "./BrandIcons";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [isOpenNow, setIsOpenNow] = useState(false);

  useEffect(() => {
    // Determine if open based on current time
    const checkOpenStatus = () => {
      const now = new Date();
      const day = now.getDay(); // 0 is Sunday, 6 is Saturday
      const hour = now.getHours();

      if (day === 0) {
        // Sunday: 10 AM to 6 PM
        setIsOpenNow(hour >= 10 && hour < 18);
      } else if (day === 6) {
        // Saturday: 8 AM to 8 PM
        setIsOpenNow(hour >= 8 && hour < 20);
      } else {
        // Monday-Friday: 9 AM to 9 PM
        setIsOpenNow(hour >= 9 && hour < 21);
      }
    };

    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setStatus("sending");
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    }, 1800);
  };

  const workingHours = [
    { days: "Monday - Friday", hours: "09:00 AM - 09:00 PM" },
    { days: "Saturday", hours: "08:00 AM - 08:00 PM" },
    { days: "Sunday", hours: "10:00 AM - 06:00 PM" },
  ];

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#060606] relative overflow-hidden">
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-crimson-primary/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold-primary mb-4">
            Get In Touch
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Contact & Lounge Hours
          </h2>
          <div className="w-24 h-[1px] bg-gold-primary/40 mb-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-stretch">
          
          {/* Contact Details & Hours (Left 6 Cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8 glass-card p-8 border border-white/5">
            <div>
              {/* Status Badge */}
              <div className="flex items-center gap-2 mb-6">
                <span className={`w-2.5 h-2.5 rounded-full ${isOpenNow ? "bg-green-500 animate-pulse" : "bg-red-500"}`} />
                <span className="text-[10px] uppercase font-bold tracking-widest text-white">
                  {isOpenNow ? "Lounge is Currently Open" : "Lounge is Currently Closed"}
                </span>
              </div>

              {/* Working Hours */}
              <div className="space-y-4 mb-8">
                <h3 className="font-serif text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Clock className="h-4.5 w-4.5 text-gold-primary" />
                  Operational Hours
                </h3>
                <div className="space-y-2.5">
                  {workingHours.map((wh, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs font-light py-2 border-b border-white/5">
                      <span className="text-gray-300">{wh.days}</span>
                      <span className="text-white font-medium">{wh.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Instant Channels */}
              <div className="space-y-4 pt-4">
                <h3 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
                  Direct Channels
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a
                    href="tel:+12125558800"
                    className="p-4 border border-white/5 hover:border-gold-primary/30 bg-black/60 flex items-center gap-3 transition-all"
                  >
                    <Phone className="h-4.5 w-4.5 text-gold-primary" />
                    <div>
                      <p className="text-[8px] uppercase text-gray-500 font-bold tracking-wider">Call Lounge</p>
                      <p className="text-white text-xs font-semibold mt-0.5">+1 (212) 555-8800</p>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/12125558800"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 border border-white/5 hover:border-gold-primary/30 bg-black/60 flex items-center gap-3 transition-all"
                  >
                    <MessageSquare className="h-4.5 w-4.5 text-gold-primary" />
                    <div>
                      <p className="text-[8px] uppercase text-gray-500 font-bold tracking-wider">WhatsApp Chat</p>
                      <p className="text-white text-xs font-semibold mt-0.5">Chat Instantly</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Social Accounts */}
            <div className="border-t border-white/5 pt-6 mt-6">
              <p className="text-[9px] uppercase text-gray-500 font-bold tracking-widest mb-3">Follow The Journal</p>
              <div className="flex gap-3">
                <a href="#" className="p-2.5 border border-white/5 text-gray-400 hover:text-gold-primary hover:border-gold-primary/30 bg-black/40 transition-all">
                  <Instagram className="h-4.5 w-4.5" />
                </a>
                <a href="#" className="p-2.5 border border-white/5 text-gray-400 hover:text-gold-primary hover:border-gold-primary/30 bg-black/40 transition-all">
                  <Facebook className="h-4.5 w-4.5" />
                </a>
                <a href="#" className="p-2.5 border border-white/5 text-gray-400 hover:text-gold-primary hover:border-gold-primary/30 bg-black/40 transition-all">
                  <Youtube className="h-4.5 w-4.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Query Form (Right 6 Cols) */}
          <div className="lg:col-span-6 glass-card p-8 border border-white/5 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-lg font-bold text-white uppercase tracking-wider mb-2">
                Leave A Message
              </h3>
              <p className="text-gray-400 text-xs font-light leading-relaxed mb-6">
                Have a question regarding corporate events, wedding bookings, or styling? Send us a quick note.
              </p>

              {status === "success" ? (
                <div className="py-16 text-center flex flex-col items-center justify-center">
                  <CheckCircle className="h-14 w-14 text-gold-primary mb-4 animate-bounce" />
                  <h4 className="font-serif text-base font-bold text-white uppercase tracking-wider mb-2">
                    Message Transmitted
                  </h4>
                  <p className="text-gray-400 text-xs font-light max-w-xs leading-relaxed">
                    Thank you. A lounge receptionist will follow up with you via email shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSendMessage} className="space-y-5">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="c_name" className="text-[9px] uppercase font-bold tracking-wider text-gray-400">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="c_name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Liam Sterling"
                      className="w-full bg-[#0a0a0a] border border-white/10 px-4 py-3 text-xs focus:border-gold-primary focus:outline-none transition-all text-white rounded-none"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="c_email" className="text-[9px] uppercase font-bold tracking-wider text-gray-400">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="c_email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. liam@example.com"
                      className="w-full bg-[#0a0a0a] border border-white/10 px-4 py-3 text-xs focus:border-gold-primary focus:outline-none transition-all text-white rounded-none"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="c_message" className="text-[9px] uppercase font-bold tracking-wider text-gray-400">
                      Your Inquiry
                    </label>
                    <textarea
                      id="c_message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Specify your inquiry..."
                      className="w-full bg-[#0a0a0a] border border-white/10 px-4 py-3 text-xs focus:border-gold-primary focus:outline-none transition-all text-white rounded-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full gold-filled-btn py-3.5 text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2"
                  >
                    {status === "sending" ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        Transmitting...
                      </>
                    ) : (
                      <>
                        Transmit Inquiry
                        <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
