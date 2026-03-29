"use client";

import React from "react";
import { motion } from "framer-motion";

const Marquee = () => {
  const marqueeItems = [
    "CURATED FOR THE MODERN SEEKER • ",
    "ARTISANAL CRAFTSMANSHIP • ",
    "SERENE LIFESTYLE • ",
    "THE BEAUTY OF INTENTIONALITY • ",
  ];

  return (
    <div className="w-full overflow-hidden py-32 border-y border-black/5 whitespace-nowrap bg-transparent">
      <motion.div
        animate={{ x: "-50%" }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="inline-block"
      >
        <div className="flex gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex gap-4">
              {marqueeItems.map((item, index) => (
                <span
                  key={index}
                  className="font-title text-4xl md:text-7xl uppercase tracking-[0.2em] font-light text-onyx-title opacity-10 select-none"
                >
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Marquee;
