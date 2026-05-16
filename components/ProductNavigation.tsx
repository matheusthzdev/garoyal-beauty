"use client";
import React from "react";
import { Product } from "@/data/products";
import { ChevronRight, ChevronLeft } from "lucide-react";

interface Props {
  products: Product[];
  activeIndex: number;
  onNext: () => void;
  onPrev: () => void;
}

export default function ProductNavigation({ products, activeIndex, onNext, onPrev }: Props) {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 bg-white/80 backdrop-blur-md px-6 py-3 rounded-full flex items-center gap-6 shadow-sm border border-gray-200/50">
      <button 
        onClick={onPrev} 
        className="p-1 hover:bg-gray-100 rounded-full transition-colors"
        aria-label="Previous Product"
      >
        <ChevronLeft className="w-5 h-5 text-gray-600" />
      </button>

      <div className="flex gap-3">
        {products.map((p, idx) => (
          <div 
            key={p.id} 
            className={`h-2 rounded-full transition-all duration-500 ${
              idx === activeIndex ? "w-8 bg-gray-800" : "w-2 bg-gray-300"
            }`}
          />
        ))}
      </div>

      <button 
        onClick={onNext} 
        className="p-1 hover:bg-gray-100 rounded-full transition-colors"
        aria-label="Next Product"
      >
        <ChevronRight className="w-5 h-5 text-gray-600" />
      </button>
    </div>
  );
}
