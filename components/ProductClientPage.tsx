"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, ChevronLeft, ChevronRight, Star, ShieldCheck, Heart, Sparkles, Leaf } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Product {
  id: string;
  name: string;
  flavor: string;
  price: string;
  desc: string;
  src: string;
  images: string[];
  full_desc: string;
  benefits: string;
  usage: string;
  ingredients: string;
  stock: number;
  category: string;
}

export default function ProductClientPage({ product }: { product: Product }) {
  const [imgIndex, setImgIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const allImages = [product.src, ...(product.images || [])].filter(Boolean);

  const reviews = [
    { name: "Mariana S.", date: "2 dias atrás", text: "Estou apaixonada! O brilho é incrível e não fica grudento. O aroma de baunilha é muito delicado.", rating: 5 },
    { name: "Beatriz L.", date: "1 semana atrás", text: "Chegou super rápido. A embalagem é linda e o produto dura muito nos lábios.", rating: 5 },
    { name: "Gabriela M.", date: "2 semanas atrás", text: "Melhor gloss que já usei na vida. Hidrata real!", rating: 4 },
  ];

  const badges = [
    { icon: Leaf, label: "Vegano" },
    { icon: Heart, label: "Cruelty Free" },
    { icon: ShieldCheck, label: "Dermatologicamente Testado" },
    { icon: Sparkles, label: "Fórmula VIP" },
  ];

  return (
    <main className="min-h-screen bg-white uppercase font-light text-gray-900 selection:bg-pink-100 selection:text-pink-600">
      <Navbar />

      <div className="pt-40 pb-24 px-6 md:px-12 lg:px-24 max-w-[1700px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        
        {/* GALERIA DE IMAGENS - EDITORIAL */}
        <div className="space-y-6">
          <div className="aspect-[4/5] bg-gray-50 rounded-[3rem] overflow-hidden relative border border-gray-100 shadow-sm group">
            <motion.img 
              key={allImages[imgIndex]}
              src={allImages[imgIndex]} 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="w-full h-full object-cover" 
            />
            {allImages.length > 1 && (
              <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 flex justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => setImgIndex((prev) => (prev - 1 + allImages.length) % allImages.length)} className="p-4 bg-white/80 backdrop-blur-md rounded-full shadow-xl hover:bg-white transition-all"><ChevronLeft size={20} /></button>
                <button onClick={() => setImgIndex((prev) => (prev + 1) % allImages.length)} className="p-4 bg-white/80 backdrop-blur-md rounded-full shadow-xl hover:bg-white transition-all"><ChevronRight size={20} /></button>
              </div>
            )}
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {allImages.map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setImgIndex(idx)}
                className={`w-24 h-32 rounded-2xl overflow-hidden flex-shrink-0 border-2 transition-all ${idx === imgIndex ? "border-pink-500 scale-105 shadow-lg" : "border-transparent opacity-60 hover:opacity-100"}`}
              >
                <img src={img} className="w-full h-full object-cover" alt={`${product.name} thumbnail ${idx}`} />
              </button>
            ))}
          </div>
        </div>

        {/* INFORMAÇÕES DO PRODUTO */}
        <div className="flex flex-col h-full justify-center">
          <div className="space-y-4 mb-10 pb-10 border-b border-gray-100">
            <div className="flex flex-col gap-1">
              <span className="text-pink-500 font-bold tracking-[0.5em] text-[10px] uppercase">{product.flavor}</span>
              <h1 className="text-5xl md:text-7xl font-thin tracking-tighter text-gray-900 leading-tight">{product.name}</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-3xl font-light text-gray-900">{product.price}</span>
              <div className="flex items-center text-yellow-400 gap-1 ml-4 border-l border-gray-100 pl-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                <span className="text-[10px] font-bold text-gray-300 ml-1 uppercase">4.9 (42 avaliações)</span>
              </div>
            </div>
          </div>

          <p className="text-gray-400 text-sm leading-relaxed mb-12 max-w-lg font-light lowercase">
            {product.full_desc}
          </p>

          <div className="space-y-8 mb-16">
            <div className="flex items-center gap-6">
              <div className="flex items-center bg-gray-50 border border-gray-100 rounded-full px-6 py-4 gap-8">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-gray-400 hover:text-pink-500 transition-colors"><ChevronLeft size={16} /></button>
                <span className="text-xs font-bold w-4 text-center">{quantity}</span>
                <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="text-gray-400 hover:text-pink-500 transition-colors"><ChevronRight size={16} /></button>
              </div>
                   <button 
                onClick={() => product.stock > 0 && addItem(product, quantity)}
                disabled={product.stock <= 0}
                className={`flex-grow py-6 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase transition-all flex items-center justify-center gap-4 ${
                  product.stock > 0 
                  ? "bg-[#111827] text-white hover:bg-pink-600 hover:shadow-2xl active:scale-95" 
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
                }`}
              >
                {product.stock > 0 ? (
                  <>Adicionar ao Carrinho <ShoppingBag size={14} /></>
                ) : (
                  "Produto Indisponível"
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 pt-10 border-t border-gray-50">
            {badges.map((b, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-pink-50 rounded-full flex items-center justify-center text-pink-500">
                  <b.icon size={18} />
                </div>
                <span className="text-[9px] font-bold tracking-widest text-gray-400 uppercase">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="bg-gray-50 py-32 px-6 md:px-12 lg:px-24 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-32">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-[10px] font-bold text-pink-500 tracking-[0.4em] uppercase">Feedback VIP</h2>
              <h3 className="text-5xl font-thin tracking-tighter text-gray-900">O que dizem sobre nós</h3>
            </div>
            <div className="space-y-10">
              {reviews.map((r, i) => (
                <div key={i} className="border-b border-gray-200 pb-10 space-y-4">
                  <div className="flex justify-between items-center w-full">
                    <div className="flex gap-1 text-yellow-400">
                       {[...Array(r.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                    </div>
                    <span className="text-[9px] font-bold text-gray-300 uppercase">{r.date}</span>
                  </div>
                  <p className="text-sm font-light text-gray-600 leading-relaxed italic">"{r.text}"</p>
                  <span className="block text-[10px] font-bold tracking-widest text-gray-900">{r.name}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-12">
             <div className="space-y-4">
                <h2 className="text-[10px] font-bold text-pink-500 tracking-[0.4em] uppercase">Especificações Técnicas</h2>
                <h3 className="text-5xl font-thin tracking-tighter text-gray-900">Detalhes da Fórmula</h3>
             </div>
             
             <div className="space-y-10">
                <div className="space-y-3">
                   <h4 className="text-[10px] font-bold tracking-widest text-gray-900">BENEFÍCIOS</h4>
                   <p className="text-xs leading-relaxed text-gray-400 font-light lowercase">{product.benefits}</p>
                </div>
                <div className="space-y-3">
                   <h4 className="text-[10px] font-bold tracking-widest text-gray-900">COMO USAR</h4>
                   <p className="text-xs leading-relaxed text-gray-400 font-light lowercase">{product.usage}</p>
                </div>
                <div className="space-y-3">
                   <h4 className="text-[10px] font-bold tracking-widest text-gray-900">INGREDIENTES</h4>
                   <p className="text-[9px] leading-relaxed text-gray-400 font-mono lowercase opacity-70">{product.ingredients}</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
