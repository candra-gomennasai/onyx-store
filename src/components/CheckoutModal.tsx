"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { X, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CheckoutModal = () => {
  const { cart, total, isCheckoutOpen, setIsCheckoutOpen, clearCart } = useCart();
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    clearCart();
  };

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setTimeout(() => setIsSuccess(false), 500);
  };

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
          className="fixed inset-0 bg-white z-[4000] overflow-y-auto px-6 py-16 md:px-[10%] md:py-24"
        >
          <div className="max-w-7xl mx-auto relative">
            <button
              onClick={handleClose}
              className="absolute -top-12 md:-top-16 right-0 text-4xl text-onyx-title hover:rotate-90 transition-transform"
            >
              <X size={40} />
            </button>

            {!isSuccess ? (
              <>
                <h2 className="font-title text-[clamp(2rem,4vw,3rem)] text-center mb-16 tracking-wide">
                  Your Sanctuary Delivery
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-[1.2fr,0.8fr] gap-16">
                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <input type="text" placeholder="Full Name" required className="checkout-input" />
                      <input type="email" placeholder="Email Address" required className="checkout-input" />
                    </div>
                    <input type="text" placeholder="Shipping Address" required className="checkout-input" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <input type="text" placeholder="City" required className="checkout-input" />
                      <input type="text" placeholder="Postal Code" required className="checkout-input" />
                    </div>

                    <h3 className="font-body text-sm font-medium uppercase tracking-widest mt-8 mb-4">
                      Payment Method (Mock)
                    </h3>
                    <input type="text" placeholder="Card Number" required className="checkout-input" />

                    <h3 className="font-body text-sm font-medium uppercase tracking-widest mt-8 mb-4">
                      Artisanal Touches
                    </h3>
                    <textarea
                      placeholder="Include a handwritten note (Optional)"
                      className="checkout-input min-h-[120px] resize-none"
                    />

                    <button type="submit" className="button w-full py-6 mt-12 text-center">
                      Place Order
                    </button>
                  </form>

                  {/* Summary */}
                  <div className="lg:sticky lg:top-8 h-fit">
                    <div className="bg-[#fcfcfc] border border-black/5 p-8 md:p-12 rounded-sm">
                      <h3 className="font-title text-2xl mb-8 border-b border-black/5 pb-4">Order Summary</h3>
                      <div className="space-y-4 mb-8">
                        {cart.map((item, i) => (
                          <div key={i} className="flex justify-between text-sm font-light">
                            <span>{item.name}</span>
                            <span>${item.price.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between font-body text-lg font-medium border-t border-black/10 pt-4">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 flex flex-col items-center"
              >
                <CheckCircle size={80} className="text-green-500 mb-8 stroke-[1px]" />
                <h2 className="font-title text-4xl mb-6">Thank you for Choosing ONYX</h2>
                <p className="max-w-2xl font-title text-2xl italic opacity-70 leading-relaxed mb-12">
                  Your order has been placed with intention. <br />
                  You will receive a confirmation sanctuary via email shortly.
                </p>
                <button onClick={handleClose} className="button">
                  Return to Store
                </button>
              </motion.div>
            )}
          </div>

          <style jsx>{`
            .checkout-input {
              width: 100%;
              padding: 1.25rem 1.5rem;
              border: 1px solid rgba(0, 0, 0, 0.1);
              background-color: #fcfcfc;
              font-family: inherit;
              font-size: 1rem;
              transition: all 0.3s ease;
              outline: none;
            }
            .checkout-input:focus {
              border-color: black;
              box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CheckoutModal;
