"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ShoppingBag } from "lucide-react";

const Navbar = () => {
  const { cart, setIsCartOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY >= 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full h-[var(--header-height)] z-[100] transition-all duration-400 flex items-center ${
        isScrolled ? "bg-white/60 backdrop-blur-2xl border-b border-black/5" : "bg-transparent"
      }`}
    >
      <nav className="container flex justify-between items-center w-full">
        <Link href="/" className="font-title text-2xl font-semibold tracking-[0.2em] text-onyx-title">
          ONYX
        </Link>

        <div className="hidden md:block">
          <ul className="flex gap-x-12">
            <li>
              <Link href="#home" className="text-xs uppercase tracking-[0.1em] font-light hover:text-onyx-firstLight transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="#shop" className="text-xs uppercase tracking-[0.1em] font-light hover:text-onyx-firstLight transition-colors">
                Shop
              </Link>
            </li>
            <li>
              <Link href="#about" className="text-xs uppercase tracking-[0.1em] font-light hover:text-onyx-firstLight transition-colors">
                About
              </Link>
            </li>
          </ul>
        </div>

        <button
          onClick={() => setIsCartOpen(true)}
          className="bg-white/60 backdrop-blur-md border border-black/5 px-4 py-2 rounded-full flex items-center gap-2 hover:bg-onyx-title hover:text-white transition-all group"
        >
          <ShoppingBag size={18} className="group-hover:scale-110 transition-transform" />
          <span className="text-sm font-light">Cart</span>
          <span className="pl-2 border-l border-current font-medium text-sm">
            {cart.length}
          </span>
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
