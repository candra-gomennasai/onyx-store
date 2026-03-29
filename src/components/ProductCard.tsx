"use client";

import React from "react";
import Image from "next/image";
import { Product, useCart } from "@/context/CartContext";
import Reveal from "./Reveal";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();

  return (
    <Reveal>
      <div className="group relative cursor-pointer" onClick={() => console.log("Detail view for", product.name)}>
        {/* Image Box */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-onyx-firstLight mb-6">
          <Image
            src={product.img}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-110"
          />
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 translate-y-5 w-[calc(100%-3rem)] py-5 bg-white/85 backdrop-blur-md font-body font-medium uppercase tracking-[0.1em] text-[0.7rem] text-onyx-title opacity-0 transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:opacity-100 group-hover:translate-y-0 hover:bg-onyx-title hover:text-white"
          >
            Add to Cart
          </button>
        </div>

        {/* Info */}
        <div className="space-y-1">
          <h3 className="font-title text-xl font-medium text-onyx-title">{product.name}</h3>
          <p className="font-light text-sm text-onyx-text opacity-70">${product.price.toFixed(2)}</p>
        </div>
      </div>
    </Reveal>
  );
};

export default ProductCard;
