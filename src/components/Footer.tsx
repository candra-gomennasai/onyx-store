"use client";

import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[hsl(30,10%,96%)] pt-32 pb-16 border-t border-black/5">
      <div className="container grid grid-cols-1 md:grid-cols-[2fr,1fr] gap-12 items-start">
        <div className="footer__content">
          <Link href="/" className="font-title text-2xl font-semibold tracking-[0.2rem] block mb-6">
            ONYX
          </Link>
          <p className="text-sm font-light opacity-70 leading-relaxed max-w-xs">
            Thoughtfully curated essentials <br /> for a calm and balanced life.
          </p>
        </div>

        <div className="flex gap-16 md:justify-end">
          <ul className="flex flex-col gap-3">
            <li>
              <Link href="#" className="text-[0.813rem] opacity-60 hover:opacity-100 hover:translate-x-1 transition-all">
                Shipping
              </Link>
            </li>
            <li>
              <Link href="#" className="text-[0.813rem] opacity-60 hover:opacity-100 hover:translate-x-1 transition-all">
                Returns
              </Link>
            </li>
            <li>
              <Link href="#" className="text-[0.813rem] opacity-60 hover:opacity-100 hover:translate-x-1 transition-all">
                Sustainability
              </Link>
            </li>
          </ul>
          <ul className="flex flex-col gap-3">
            <li>
              <a
                href="https://instagram.com/candra.pramudya.arunita"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[0.813rem] opacity-60 hover:opacity-100 hover:translate-x-1 transition-all"
              >
                Instagram
              </a>
            </li>
            <li>
              <Link href="#" className="text-[0.813rem] opacity-60 hover:opacity-100 hover:translate-x-1 transition-all">
                Pinterest
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mt-20 pt-8 border-t border-black/5 text-center">
        <p className="text-[0.75rem] font-light opacity-40 tracking-wider">
          &#169; 2026 ONYX Studio. Crafted with intention by{" "}
          <a
            href="https://instagram.com/candra.pramudya.arunita"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-onyx-title hover:opacity-100 transition-all border-b border-transparent hover:border-onyx-title"
          >
            Candra Pramudya Arunita
          </a>
          .
        </p>
      </div>
    </footer>
  );
};

export default Footer;
