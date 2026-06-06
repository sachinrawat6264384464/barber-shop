"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Team from "@/components/Team";
import Pricing from "@/components/Pricing";
import Booking from "@/components/Booking";
import Payment from "@/components/Payment";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";
import Membership from "@/components/Membership";
import ProductShop from "@/components/ProductShop";
import Location from "@/components/Location";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

interface BookingDetails {
  name: string;
  phone: string;
  email: string;
  service: string;
  barber: string;
  date: string;
  timeSlot: string;
  notes: string;
  serviceName?: string;
  servicePrice?: string;
  barberName?: string;
}

export default function Home() {
  const [checkoutDetails, setCheckoutDetails] = useState<BookingDetails | null>(null);

  const handleProceedToPayment = (details: BookingDetails) => {
    setCheckoutDetails(details);
  };

  const handlePaymentSuccess = () => {
    // We keep checkout modal open showing success details for a few seconds
    // and then clear the state
    setTimeout(() => {
      setCheckoutDetails(null);
    }, 4500);
  };

  return (
    <>
      {/* 1. Transparent Floating Navbar */}
      <Navbar />

      <main className="relative bg-[#060606]">
        {/* Decorative ambient background overlays */}
        <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-[#0e0c07]/30 to-transparent pointer-events-none -z-10" />

        {/* 1. Cinematic Hero Section */}
        <Hero />

        {/* 2. About Our Barbershop */}
        <About />

        {/* 3. Services Section */}
        <Services />

        {/* 4. Barber Team Section */}
        <Team />

        {/* 5. Pricing Section */}
        <Pricing />

        {/* 6. Online Appointment Booking */}
        <Booking onProceedToPayment={handleProceedToPayment} />

        {/* 8. Before & After Gallery */}
        <Gallery />

        {/* 10. Why Choose Us & 11. Statistics Section */}
        <WhyChooseUs />

        {/* 12. Membership Plans */}
        <Membership />

        {/* 13. Shop Products Section */}
        <ProductShop />

        {/* 9. Customer Reviews */}
        <Testimonials />

        {/* 14. Location Section */}
        <Location />

        {/* 15. Contact Section */}
        <Contact />
      </main>

      {/* 16. Footer */}
      <Footer />

      {/* 7. Payment Integration Overlay */}
      <Payment
        bookingDetails={checkoutDetails}
        isOpen={checkoutDetails !== null}
        onClose={() => setCheckoutDetails(null)}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </>
  );
}
