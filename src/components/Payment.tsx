"use client";

import React, { useState } from "react";
import { Lock, ShieldCheck, CreditCard, X, CheckCircle, ArrowRight, Smartphone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { BookingDetails } from "@/types/booking";

interface PaymentProps {
  bookingDetails: BookingDetails | null;
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: () => void;
}

type PaymentMethod = "card" | "upi" | "gpay" | "phonepe" | "paytm";

export default function Payment({ bookingDetails, isOpen, onClose, onPaymentSuccess }: PaymentProps) {
  const [paymentType, setPaymentType] = useState<"deposit" | "full">("deposit");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // Card input states
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  // UPI state
  const [upiId, setUpiId] = useState("");

  if (!bookingDetails) return null;

  // Extract prices
  const fullPriceNum = parseInt(bookingDetails.servicePrice?.replace(/[^0-9]/g, "") || "") || 50;
  const depositPrice = 15;
  const activePrice = paymentType === "deposit" ? depositPrice : fullPriceNum;

  const triggerConfetti = () => {
    // Fire confetti from left
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { x: 0.1, y: 0.8 }
    });
    // Fire confetti from right
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { x: 0.9, y: 0.8 }
    });
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      triggerConfetti();
      
      // Delay parent callbacks
      setTimeout(() => {
        onPaymentSuccess();
      }, 5000);
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-[#0e0e0e] border border-gold-primary/20 p-6 md:p-8 z-10 text-white overflow-hidden shadow-2xl"
          >
            {/* Gold highlight line on top */}
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-gold-primary to-gold-dark" />

            {/* Success screen */}
            {isSuccess ? (
              <div className="py-10 text-center flex flex-col items-center justify-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.2, 1] }}
                  transition={{ duration: 0.5 }}
                >
                  <CheckCircle className="h-20 w-20 text-gold-primary mb-6" />
                </motion.div>
                <h3 className="font-serif text-2xl font-bold mb-2 tracking-wide text-white">
                  Payment Successful!
                </h3>
                <p className="text-gold-primary text-xs uppercase tracking-widest font-semibold mb-6">
                  Receipt Ref: APX-{Math.floor(100000 + Math.random() * 900000)}
                </p>
                <div className="w-full bg-[#060606] border border-white/5 p-4 rounded-none text-left space-y-2 mb-8 text-xs font-light text-gray-300">
                  <p><span className="text-gray-500 font-medium">Service:</span> {bookingDetails.serviceName}</p>
                  <p><span className="text-gray-500 font-medium">Barber:</span> {bookingDetails.barberName}</p>
                  <p><span className="text-gray-500 font-medium">Schedule:</span> {bookingDetails.date} at {bookingDetails.timeSlot}</p>
                  <p><span className="text-gray-500 font-medium">Paid Amount:</span> ${activePrice}.00 ({paymentType === "deposit" ? "Advance Deposit" : "Full Fare"})</p>
                </div>
                <p className="text-gray-400 text-xs font-light max-w-sm mb-4 leading-relaxed">
                  Confirmation sent to <span className="text-white font-medium">{bookingDetails.email}</span>. Please arrive 10 minutes prior to your slot.
                </p>
                <button
                  onClick={onClose}
                  className="gold-outline-btn px-8 py-3 text-xs uppercase tracking-widest font-bold"
                >
                  Close & Return
                </button>
              </div>
            ) : (
              /* Checkout Form */
              <div>
                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-white uppercase tracking-wider">
                      Secure Checkout
                    </h3>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-0.5">
                      APEX & CO. Grooming Lounge
                    </p>
                  </div>
                  <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Booking Brief */}
                <div className="bg-[#060606] p-4 border border-white/5 mb-6 text-xs flex justify-between items-center">
                  <div>
                    <p className="font-medium text-white">{bookingDetails.serviceName}</p>
                    <p className="text-gray-400 text-[10px] uppercase mt-0.5">
                      {bookingDetails.date} @ {bookingDetails.timeSlot} • {bookingDetails.barberName}
                    </p>
                  </div>
                  <span className="font-serif text-gold-primary font-bold text-sm">
                    {bookingDetails.servicePrice}
                  </span>
                </div>

                <form onSubmit={handlePayment} className="space-y-6">
                  {/* Select Deposit vs Full Payment */}
                  <div className="flex flex-col gap-2.5">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-gray-400">
                      Payment Option
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setPaymentType("deposit")}
                        className={`p-3 text-left border flex flex-col justify-between transition-all duration-300 ${
                          paymentType === "deposit"
                            ? "bg-gold-primary/10 border-gold-primary"
                            : "bg-[#060606] border-white/5 hover:border-white/10"
                        }`}
                      >
                        <span className="text-[10px] font-semibold text-white uppercase tracking-wider">Advance Deposit</span>
                        <span className="text-gold-primary font-serif font-black text-sm mt-1">${depositPrice}.00</span>
                      </button>
                      
                      <button
                        type="button"
                        onClick={() => setPaymentType("full")}
                        className={`p-3 text-left border flex flex-col justify-between transition-all duration-300 ${
                          paymentType === "full"
                            ? "bg-gold-primary/10 border-gold-primary"
                            : "bg-[#060606] border-white/5 hover:border-white/10"
                        }`}
                      >
                        <span className="text-[10px] font-semibold text-white uppercase tracking-wider">Full Prepayment</span>
                        <span className="text-gold-primary font-serif font-black text-sm mt-1">${fullPriceNum}.00</span>
                      </button>
                    </div>
                  </div>

                  {/* Payment Methods */}
                  <div className="flex flex-col gap-2.5">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-gray-400">
                      Select Payment Method
                    </label>
                    <div className="grid grid-cols-5 gap-2">
                      {[
                        { id: "card", label: "Card", icon: <CreditCard className="h-4 w-4" /> },
                        { id: "upi", label: "UPI", icon: <Smartphone className="h-4 w-4" /> },
                        { id: "gpay", label: "GPay", icon: <span className="font-bold text-[9px]">GPay</span> },
                        { id: "phonepe", label: "PPe", icon: <span className="font-bold text-[9px]">Pe</span> },
                        { id: "paytm", label: "Paytm", icon: <span className="font-bold text-[9px]">Paytm</span> },
                      ].map((method) => (
                        <button
                          type="button"
                          key={method.id}
                          onClick={() => setPaymentMethod(method.id as PaymentMethod)}
                          className={`py-2 px-1 border flex flex-col items-center justify-center gap-1 transition-all duration-300 ${
                            paymentMethod === method.id
                              ? "bg-gold-primary text-black border-gold-primary font-bold"
                              : "bg-[#060606] border-white/5 text-gray-400 hover:border-white/10"
                          }`}
                        >
                          {method.icon}
                          <span className="text-[8px] uppercase tracking-wide">{method.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Payment details conditional rendering */}
                  <div className="bg-[#060606] border border-white/5 p-4 min-h-[140px] flex flex-col justify-center">
                    {paymentMethod === "card" && (
                      <div className="space-y-3">
                        <div className="flex flex-col gap-1.5">
                          <input
                            type="text"
                            required
                            placeholder="Card Number (4000 1234 5678 9010)"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value.replace(/[^0-9]/g, "").substring(0, 16))}
                            className="bg-black border border-white/10 px-3 py-2 text-xs focus:border-gold-primary focus:outline-none transition-all text-white rounded-none"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            type="text"
                            required
                            placeholder="MM / YY"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value.substring(0, 5))}
                            className="bg-black border border-white/10 px-3 py-2 text-xs focus:border-gold-primary focus:outline-none transition-all text-white rounded-none text-center"
                          />
                          <input
                            type="password"
                            required
                            placeholder="CVV"
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value.replace(/[^0-9]/g, "").substring(0, 3))}
                            className="bg-black border border-white/10 px-3 py-2 text-xs focus:border-gold-primary focus:outline-none transition-all text-white rounded-none text-center"
                          />
                        </div>
                      </div>
                    )}

                    {paymentMethod === "upi" && (
                      <div className="flex flex-col gap-2">
                        <input
                          type="text"
                          required
                          placeholder="Enter UPI ID (e.g. username@okaxis)"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          className="bg-black border border-white/10 px-3 py-2.5 text-xs focus:border-gold-primary focus:outline-none transition-all text-white rounded-none"
                        />
                        <span className="text-[9px] text-gray-500 text-center">Accepting PhonePe, GPay, Paytm, BHIM UPI apps</span>
                      </div>
                    )}

                    {["gpay", "phonepe", "paytm"].includes(paymentMethod) && (
                      <div className="text-center space-y-2 py-2">
                        <Smartphone className="h-7 w-7 mx-auto text-gold-primary animate-pulse" />
                        <p className="text-xs font-light text-gray-300">
                          We will request payment authorization on your registered mobile number for <span className="font-semibold">{paymentMethod.toUpperCase()}</span>.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Security Badge */}
                  <div className="flex items-center justify-between text-gray-500 text-[10px] border-t border-white/5 pt-4">
                    <div className="flex items-center gap-1.5">
                      <Lock className="h-3.5 w-3.5 text-gold-primary" />
                      <span>256-bit SSL Encrypted</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-gold-primary" />
                      <span>PCI-DSS Compliant</span>
                    </div>
                  </div>

                  {/* Pay button */}
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full gold-filled-btn py-4 text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isProcessing ? (
                      <div className="flex items-center gap-2">
                        <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        Processing Securely...
                      </div>
                    ) : (
                      <>
                        Pay ${activePrice}.00 Now
                        <ArrowRight className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
