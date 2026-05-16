"use client";
import React from "react";
import { Product } from "@/data/products";
import { motion } from "framer-motion";

interface Props {
  product: Product;
}

export default function VideoHero({ product }: Props) {
  // Mapeia cada página ao seu vídeo de hero
  const videoMap: Record<string, string> = {
    "novidades": "/videos/hero.mp4",
    "haircare-3in1": "/produtoscapilar/hero/herocapilar.mp4",
  };
  const videoSrc = videoMap[product.id] || "/videos/hero.mp4";

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center">
      {/* Background Video */}
      <video
        key={videoSrc}
        className="absolute inset-0 w-full h-full object-cover opacity-80"
        src={videoSrc}
        autoPlay
        muted
        loop
        playsInline
      />
      
      {/* Dark Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80 pointer-events-none" />

      {/* Hero Content - Alinhado à esquerda como solicitado */}
      <div className="absolute top-24 md:top-[52%] md:-translate-y-1/2 left-0 md:left-[8%] lg:left-[12%] right-0 md:right-auto z-10 flex flex-col items-center md:items-start text-center md:text-left px-6 md:px-0 max-w-2xl pointer-events-none">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-8xl lg:text-[9rem] font-thin tracking-tighter text-white mb-6 drop-shadow-2xl leading-[0.9] uppercase"
        >
          {product.name}
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-2xl lg:text-3xl font-light text-white/90 mb-12 drop-shadow-lg max-w-xl"
        >
          {product.subName}
        </motion.p>
        
        <motion.button 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-4 uppercase tracking-[0.3em] text-xs font-medium hover:bg-white hover:text-black transition-all duration-500 pointer-events-auto rounded-full"
        >
          Descubra Mais
        </motion.button>
      </div>
    </section>
  );
}
