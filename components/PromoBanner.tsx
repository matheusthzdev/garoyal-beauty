"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";

interface Banner {
  src: string;
  link: string;
  location?: string;
}

interface PromoBannerProps {
  banners: Banner[];
  location?: string;
  id?: string;
}

export default function PromoBanner({ banners, location, id }: PromoBannerProps) {
  const filteredBanners = location
    ? banners.filter((b) => (b.location || "novidades") === location)
    : banners;
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(0);
  }, [location]);

  useEffect(() => {
    if (filteredBanners.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredBanners.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [filteredBanners.length]);

  const next = () => setCurrentIndex((prev) => (prev + 1) % filteredBanners.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + filteredBanners.length) % filteredBanners.length);

  if (!filteredBanners || filteredBanners.length === 0) return null;

  const currentBanner = filteredBanners[currentIndex];

  return (
    <section id={id} className="pt-8 md:pt-16 pb-0 bg-transparent">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        <div className="w-full overflow-hidden rounded-[2rem] shadow-2xl group border border-white/5 relative">
        <a
          href={currentBanner.link || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full"
        >
          {/*
            Mobile : altura fixa de 56vw  → imagem com proporção 16:9 fica bem
            Tablet+: aspect-ratio real 1920/700 (~2.74:1)
            A imagem sempre cobre o container com object-cover.
          */}
          <div
            className="relative w-full overflow-hidden cursor-pointer aspect-[4/3] md:aspect-[1920/700]"
          >
            {/* Mobile override: leave padding as-is (56vw), desktop uses 700px max */}
            <AnimatePresence mode="wait">
              <motion.img
                key={currentBanner.src}
                src={currentBanner.src}
                alt="Promoção Garoyal"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </AnimatePresence>

            {/* Dark gradient for button legibility */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />

            {/* CTA Button — centered bottom on mobile, bottom-right on desktop */}
            <div className="absolute bottom-4 md:bottom-8 left-1/2 md:left-auto md:right-8 -translate-x-1/2 md:translate-x-0 z-10">
              <div className="flex bg-white/95 backdrop-blur-md px-5 md:px-8 py-3 md:py-4 rounded-full shadow-2xl items-center gap-3 text-gray-900 border border-white hover:bg-white hover:scale-105 transition-all active:scale-95 group/btn">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Adquira já</span>
                <ShoppingBag size={15} className="text-pink-500 group-hover/btn:scale-110 transition-all" />
              </div>
            </div>
          </div>
        </a>

        {/* Navigation — arrows always visible on mobile (not just on hover) */}
        {filteredBanners.length > 1 && (
          <>
            <button
              onClick={(e) => { e.preventDefault(); prev(); }}
              className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 w-9 h-9 md:w-14 md:h-14 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-md text-gray-900 shadow-lg md:opacity-0 md:group-hover:opacity-100 transition-all hover:bg-white active:scale-90 z-20"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={(e) => { e.preventDefault(); next(); }}
              className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 w-9 h-9 md:w-14 md:h-14 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-md text-gray-900 shadow-lg md:opacity-0 md:group-hover:opacity-100 transition-all hover:bg-white active:scale-90 z-20"
            >
              <ChevronRight size={18} />
            </button>

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 md:left-8 -translate-x-1/2 md:translate-x-0 flex gap-2 z-10">
              {filteredBanners.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.preventDefault(); setCurrentIndex(i); }}
                  className={`h-1.5 rounded-full transition-all ${
                    i === currentIndex ? "bg-white w-8" : "bg-white/50 w-3 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </>
        )}
        </div>
      </div>
    </section>
  );
}
