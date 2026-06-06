"use client";

import React, { useState } from "react";
import { Calendar, User, FileText, ChevronRight, Clock, Scissors } from "lucide-react";
import { BookingDetails } from "@/types/booking";

interface BookingFormProps {
  onProceedToPayment: (bookingDetails: BookingDetails) => void;
}

export default function Booking({ onProceedToPayment }: BookingFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "haircut",
    barber: "any",
    date: "",
    timeSlot: "",
    notes: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const services = [
    { id: "haircut", name: "Signature Haircut", price: "$50" },
    { id: "beard-trim", name: "Bespoke Beard Trim", price: "$35" },
    { id: "hair-styling", name: "Luxury Hair Styling", price: "$30" },
    { id: "hair-wash", name: "Revitalizing Hair Wash", price: "$20" },
    { id: "hair-spa", name: "Premium Hair Spa", price: "$60" },
    { id: "facial-treatment", name: "Facial Detox", price: "$65" },
    { id: "hair-coloring", name: "Creative Hair Dye", price: "$80" },
    { id: "kids-haircut", name: "Young Gent's Cut", price: "$35" },
    { id: "premium-grooming", name: "Apex Premium Package", price: "$120" },
    { id: "wedding-groom", name: "Royal Wedding Package", price: "$250" },
  ];

  const barbers = [
    { id: "any", name: "Any Master Barber" },
    { id: "barry", name: "Barry Vance (Founder)" },
    { id: "sarah", name: "Sarah Sterling (Stylist)" },
    { id: "marcus", name: "Marcus Thorne (Fades)" },
  ];

  const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM",
    "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM"
  ];

  // Helper for date selections (next 7 days)
  const getNext7Days = () => {
    const dates = [];
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push({
        fullDate: d.toISOString().split("T")[0],
        dayName: days[d.getDay()],
        dayNum: d.getDate(),
        monthName: months[d.getMonth()]
      });
    }
    return dates;
  };

  const next7Days = getNext7Days();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full Name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid";
    if (!formData.date) newErrors.date = "Please select a date";
    if (!formData.timeSlot) newErrors.timeSlot = "Please select a time slot";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const selectedService = services.find(s => s.id === formData.service);
      const selectedBarber = barbers.find(b => b.id === formData.barber);
      onProceedToPayment({
        ...formData,
        serviceName: selectedService?.name,
        servicePrice: selectedService?.price,
        barberName: selectedBarber?.name,
      });
    } else {
      // scroll to errors
      const el = document.getElementById("booking-card");
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="booking" className="py-24 md:py-32 bg-[#060606] relative overflow-hidden">
      <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-gold-primary/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold-primary mb-4">
            Bespoke Scheduling
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Book An Appointment
          </h2>
          <div className="w-24 h-[1px] bg-gold-primary/40 mb-6" />
          <p className="text-gray-400 font-light max-w-xl text-sm leading-relaxed">
            Reserve your chair with our master barbers. Fill out the booking form below to secure your luxury grooming session.
          </p>
        </div>

        {/* Booking Card */}
        <div id="booking-card" className="max-w-4xl mx-auto glass-card p-8 md:p-12 border border-gold-primary/10">
          <form onSubmit={handleSubmit} className="space-y-10">
            
            {/* Step 1: Personal Details */}
            <div>
              <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-6">
                <User className="h-5 w-5 text-gold-primary" />
                <h3 className="font-serif text-lg font-bold text-white uppercase tracking-wider">
                  1. Contact Information
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Full Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-[10px] uppercase font-bold tracking-wider text-gray-400">
                    Full Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. John Doe"
                      className="w-full bg-[#0a0a0a] border border-white/10 px-4 py-3 text-sm focus:border-gold-primary focus:outline-none transition-all duration-300 text-white rounded-none"
                    />
                  </div>
                  {errors.name && <span className="text-red-500 text-[10px] mt-1">{errors.name}</span>}
                </div>

                {/* Phone Number */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-[10px] uppercase font-bold tracking-wider text-gray-400">
                    Phone Number
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +1 555-0199"
                      className="w-full bg-[#0a0a0a] border border-white/10 px-4 py-3 text-sm focus:border-gold-primary focus:outline-none transition-all duration-300 text-white rounded-none"
                    />
                  </div>
                  {errors.phone && <span className="text-red-500 text-[10px] mt-1">{errors.phone}</span>}
                </div>

                {/* Email Address */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-[10px] uppercase font-bold tracking-wider text-gray-400">
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. john@example.com"
                      className="w-full bg-[#0a0a0a] border border-white/10 px-4 py-3 text-sm focus:border-gold-primary focus:outline-none transition-all duration-300 text-white rounded-none"
                    />
                  </div>
                  {errors.email && <span className="text-red-500 text-[10px] mt-1">{errors.email}</span>}
                </div>
              </div>
            </div>

            {/* Step 2: Grooming Customization */}
            <div>
              <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-6">
                <Scissors className="h-5 w-5 text-gold-primary" />
                <h3 className="font-serif text-lg font-bold text-white uppercase tracking-wider">
                  2. Customize Treatment
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Service Selector */}
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-gray-400">
                    Select Grooming Service
                  </label>
                  <div className="grid grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-2 border border-white/5 p-2 bg-[#080808]">
                    {services.map((service) => (
                      <button
                        type="button"
                        key={service.id}
                        onClick={() => setFormData(prev => ({ ...prev, service: service.id }))}
                        className={`p-3 text-left border flex flex-col justify-between transition-all duration-300 ${
                          formData.service === service.id
                            ? "bg-gold-primary/10 border-gold-primary"
                            : "bg-[#0a0a0a] border-white/5 hover:border-gold-primary/30"
                        }`}
                      >
                        <span className="text-xs font-semibold text-white tracking-wide">{service.name}</span>
                        <span className="text-gold-primary font-serif font-bold text-xs mt-2">{service.price}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Barber Selector */}
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-gray-400">
                    Preferred Master Barber
                  </label>
                  <div className="flex flex-col gap-3">
                    {barbers.map((barber) => (
                      <button
                        type="button"
                        key={barber.id}
                        onClick={() => setFormData(prev => ({ ...prev, barber: barber.id }))}
                        className={`p-4 text-left border flex items-center justify-between transition-all duration-300 ${
                          formData.barber === barber.id
                            ? "bg-gold-primary/10 border-gold-primary"
                            : "bg-[#0a0a0a] border-white/5 hover:border-gold-primary/30"
                        }`}
                      >
                        <span className="text-xs font-semibold text-white">{barber.name}</span>
                        <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                          formData.barber === barber.id ? "border-gold-primary" : "border-gray-500"
                        }`}>
                          {formData.barber === barber.id && <div className="w-1.5 h-1.5 rounded-full bg-gold-primary" />}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Date and Time selection */}
            <div>
              <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-6">
                <Calendar className="h-5 w-5 text-gold-primary" />
                <h3 className="font-serif text-lg font-bold text-white uppercase tracking-wider">
                  3. Select Appointment Slot
                </h3>
              </div>
              
              {/* Date Selection Pills */}
              <div className="flex flex-col gap-3 mb-6">
                <label className="text-[10px] uppercase font-bold tracking-wider text-gray-400">
                  Select Date
                </label>
                <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-thin">
                  {next7Days.map((d) => (
                    <button
                      type="button"
                      key={d.fullDate}
                      onClick={() => {
                        setFormData(prev => ({ ...prev, date: d.fullDate }));
                        if (errors.date) setErrors(prev => { const n = { ...prev }; delete n.date; return n; });
                      }}
                      className={`flex flex-col items-center p-3.5 min-w-[75px] border transition-all duration-300 shrink-0 ${
                        formData.date === d.fullDate
                          ? "bg-gold-primary text-black border-gold-primary font-bold"
                          : "bg-[#0a0a0a] border-white/5 text-gray-400 hover:border-gold-primary/30"
                      }`}
                    >
                      <span className="text-[10px] uppercase tracking-widest">{d.dayName}</span>
                      <span className="font-serif text-lg font-extrabold my-1">{d.dayNum}</span>
                      <span className="text-[9px] uppercase tracking-wider">{d.monthName}</span>
                    </button>
                  ))}
                </div>
                {errors.date && <span className="text-red-500 text-[10px] mt-1">{errors.date}</span>}
              </div>

              {/* Time Slot Selection Pills */}
              <div className="flex flex-col gap-3">
                <label className="text-[10px] uppercase font-bold tracking-wider text-gray-400">
                  Select Time Slot
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                  {timeSlots.map((slot) => (
                    <button
                      type="button"
                      key={slot}
                      onClick={() => {
                        setFormData(prev => ({ ...prev, timeSlot: slot }));
                        if (errors.timeSlot) setErrors(prev => { const n = { ...prev }; delete n.timeSlot; return n; });
                      }}
                      className={`py-3 text-center text-xs border transition-all duration-300 ${
                        formData.timeSlot === slot
                          ? "bg-gold-primary text-black border-gold-primary font-bold"
                          : "bg-[#0a0a0a] border-white/5 text-gray-400 hover:border-gold-primary/30"
                      }`}
                    >
                      <div className="flex items-center justify-center gap-1">
                        <Clock className="h-3.5 w-3.5 opacity-55" />
                        <span>{slot}</span>
                      </div>
                    </button>
                  ))}
                </div>
                {errors.timeSlot && <span className="text-red-500 text-[10px] mt-1">{errors.timeSlot}</span>}
              </div>
            </div>

            {/* Special Notes */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-4">
                <FileText className="h-5 w-5 text-gold-primary" />
                <h3 className="font-serif text-lg font-bold text-white uppercase tracking-wider">
                  4. Special Notes (Optional)
                </h3>
              </div>
              <textarea
                name="notes"
                id="notes"
                rows={3}
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="Let us know about any styling preferences, scalp sensitivities, or special requests..."
                className="w-full bg-[#0a0a0a] border border-white/10 px-4 py-3 text-sm focus:border-gold-primary focus:outline-none transition-all duration-300 text-white rounded-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-6 border-t border-white/5 flex justify-end">
              <button
                type="submit"
                className="gold-filled-btn px-10 py-4.5 text-xs uppercase tracking-widest font-bold flex items-center gap-2"
              >
                Proceed to Payment
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
}
