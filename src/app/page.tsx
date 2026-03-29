"use client";

import React from "react";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/context/CartContext";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      
      <div id="marquee">
        <Marquee />
      </div>

      {/* ABOUT SECTION */}
      <section id="about" className="section bg-onyx-body overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 items-center">
            <Reveal>
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden group">
                <Image
                  src="/about.png"
                  alt="The Onyx Essence"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
            </Reveal>

            <div className="space-y-8">
              <Reveal delay={0.2}>
                <h2 className="text-[clamp(2.5rem,5vw,3.5rem)] leading-[1.1] mb-8">
                  The <br /> Onyx Essence
                </h2>
              </Reveal>
              
              <Reveal delay={0.3}>
                <p className="font-light text-lg opacity-80 leading-relaxed md:max-w-md">
                  We believe in the beauty of the intentional. Every piece in our collection is curated for its soul, its story, and its ability to bring a moment of serenity to your daily ritual.
                </p>
              </Reveal>
              
              <Reveal delay={0.4}>
                <p className="font-light text-lg opacity-80 leading-relaxed md:max-w-md">
                  Born from a quiet appreciation for artisanal craftsmanship, ONYX is more than a store—it's a sanctuary for the modern seeker.
                </p>
              </Reveal>

              <div className="flex gap-12 pt-8 border-t border-black/5">
                <Reveal delay={0.5}>
                  <div className="space-y-1">
                    <span className="block font-title text-3xl font-medium">100%</span>
                    <span className="text-[0.75rem] uppercase tracking-widest text-onyx-text opacity-50">Artisanal</span>
                  </div>
                </Reveal>
                <Reveal delay={0.6}>
                  <div className="space-y-1">
                    <span className="block font-title text-3xl font-medium">Global</span>
                    <span className="text-[0.75rem] uppercase tracking-widest text-onyx-text opacity-50">Ethics</span>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SHOP SECTION */}
      <section id="shop" className="section bg-white">
        <div className="container">
          <Reveal>
            <h2 className="text-center text-[clamp(2.5rem,5vw,3.5rem)] mb-20 tracking-wide font-medium">The Collection</h2>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section id="newsletter" className="section relative text-center">
        <div className="container max-w-2xl mx-auto space-y-12">
          <Reveal>
            <h2 className="text-[clamp(2.5rem,5vw,3.5rem)] tracking-wide">Join the Sanctuary</h2>
          </Reveal>
          
          <Reveal delay={0.2}>
            <p className="font-light italic opacity-60 max-w-lg mx-auto leading-relaxed">
              A quiet inbox promise. Only intentional updates on new arrivals and artisanal stories.
            </p>
          </Reveal>
          
          <Reveal delay={0.4}>
            <form className="flex flex-col md:flex-row gap-4 items-center border-b border-black/10 pb-4 focus-within:border-black transition-all">
              <input 
                type="email" 
                placeholder="Your minimalist email" 
                className="bg-transparent text-center md:text-left py-4 flex-grow focus:outline-none font-light text-lg w-full"
                required 
              />
              <button type="submit" className="button w-full md:w-fit whitespace-nowrap">Subscribe</button>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
