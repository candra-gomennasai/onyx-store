"use client";

import React from "react";
import { useCart } from "@/context/CartContext";
import { X, Trash2 } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const CartDrawer = () => {
  const { cart, removeFromCart, isCartOpen, setIsCartOpen, total, setIsCheckoutOpen } = useCart();

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/10 backdrop-blur-sm z-[150] cursor-pointer"
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: isCartOpen ? 0 : "100%" }}
        transition={{ duration: 0.6, ease: [0.85, 0, 0.15, 1] }}
        className="fixed top-0 right-0 w-full max-w-[450px] h-full bg-white z-[200] p-8 md:p-12 shadow-2xl flex flex-col"
      >
        <div className="flex justify-between items-center mb-12">
          <h3 className="font-title text-3xl font-medium">Your Selection</h3>
          <button onClick={() => setIsCartOpen(false)} className="text-onyx-title hover:rotate-90 transition-transform">
            <X size={28} />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto pr-4 -mr-4 space-y-8">
          {cart.length === 0 ? (
            <div className="text-center py-20 opacity-50 italic font-light tracking-wide">
              Your cart is as light as air.
            </div>
          ) : (
            cart.map((item, index) => (
              <motion.div
                key={`${item.id}-${index}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-6 items-center group"
              >
                <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-onyx-body flex-shrink-0">
                  <Image src={item.img} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-grow">
                  <h4 className="font-title text-lg font-medium mb-1">{item.name}</h4>
                  <p className="text-sm font-light opacity-70">${item.price.toFixed(2)}</p>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="opacity-20 group-hover:opacity-100 text-red-500 hover:scale-110 transition-all"
                >
                  <Trash2 size={20} />
                </button>
              </motion.div>
            ))
          )}
        </div>

        <div className="pt-8 border-t border-black/5 mt-auto">
          <div className="flex justify-between items-center mb-8">
            <span className="font-title text-xl">Total</span>
            <span className="font-title text-2xl font-medium">${total.toFixed(2)}</span>
          </div>
          <button
            disabled={cart.length === 0}
            onClick={() => {
              setIsCartOpen(false);
              setIsCheckoutOpen(true);
            }}
            className="button w-full text-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Checkout
          </button>
        </div>
      </motion.aside>
    </>
  );
};

export default CartDrawer;
