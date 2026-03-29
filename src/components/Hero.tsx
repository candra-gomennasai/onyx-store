"use client";

import React from "react";
import Link from "next/link";
import Reveal from "./Reveal";

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden">
      <div className="container relative z-10 w-full">
        <div className="max-w-[1400px]">
          <Reveal delay={0.2}>
            <h1 className="text-onyx-title text-[clamp(2.5rem,8vw,5rem)] leading-[1.1] mb-6 font-medium">
              Elevated <br /> Simplicity.
            </h1>
          </Reveal>
          
          <Reveal delay={0.4}>
            <p className="text-lg md:text-xl font-light mb-10 max-w-lg leading-relaxed text-onyx-text">
              Curated essentials for the modern seeker. <br />
              Design that breathes, quality that lasts.
            </p>
          </Reveal>
          
          <Reveal delay={0.6}>
            <Link href="#shop" className="button">
              Explore Collection
            </Link>
          </Reveal>
        </div>
      </div>
      
      {/* Background with mask */}
      <div 
        className="absolute top-0 right-0 w-full md:w-[65%] h-full bg-[url('/hero.png')] bg-cover bg-center z-0 opacity-80"
        style={{
          maskImage: "linear-gradient(to left, rgba(0,0,0,1) 50%, rgba(0,0,0,0))",
          WebkitMaskImage: "linear-gradient(to left, rgba(0,0,0,1) 50%, rgba(0,0,0,0))",
        }}
      />
      
      {/* Mobile background fallback overlay */}
      <div className="absolute inset-0 bg-onyx-body/40 md:hidden z-[1]" />
    </section>
  );
};

export default Hero;
