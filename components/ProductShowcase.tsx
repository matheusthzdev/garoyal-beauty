"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ShoppingBag, Sparkles, Droplets, Heart, Star } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

interface ProductCardProps {
  id: string;
  name: string;
  flavor: string;
  price: string;
  desc: string;
  images?: string[];
  src?: string;
  stock?: number;
  category?: string;
}



const getFlavorStyle = (name: string = "", flavor: string = "") => {
  const n = name.toLowerCase();
  const f = flavor.toLowerCase();
  const search = `${n} ${f}`;

  if (search.includes("chiclete")) return { bg: "from-pink-500/10 via-pink-900/20 to-transparent", badge: "BRILHO INTENSO", border: "border-pink-500/30", text: "text-pink-400", glow: "group-hover:shadow-[0_0_40px_rgba(236,72,153,0.15)]" };
  if (search.includes("baunilha") || search.includes("good") || search.includes("bruma") || search.includes("capilar") || search.includes("haircare")) return { bg: "from-amber-500/10 via-amber-900/20 to-transparent", badge: "TOQUE DE LUXO", border: "border-amber-500/30", text: "text-amber-400", glow: "group-hover:shadow-[0_0_40px_rgba(245,158,11,0.15)]" };
  if (search.includes("million")) return { bg: "from-orange-400/10 via-orange-900/20 to-transparent", badge: "PREMIUM GLOW", border: "border-orange-400/30", text: "text-orange-400", glow: "group-hover:shadow-[0_0_40px_rgba(251,146,60,0.15)]" };
  if (search.includes("morango") || search.includes("cereja")) return { bg: "from-red-500/10 via-red-900/20 to-transparent", badge: "HIDRATA E REALÇA", border: "border-red-500/30", text: "text-red-400", glow: "group-hover:shadow-[0_0_40px_rgba(239,68,68,0.15)]" };
  if (search.includes("chocolate") || search.includes("tutti")) return { bg: "from-orange-500/10 via-orange-900/20 to-transparent", badge: "AROMA PREMIUM", border: "border-orange-500/30", text: "text-orange-400", glow: "group-hover:shadow-[0_0_40px_rgba(249,115,22,0.15)]" };
  
  return { bg: "from-purple-500/10 via-purple-900/20 to-transparent", badge: "EDIÇÃO LIMITADA", border: "border-purple-500/30", text: "text-purple-400", glow: "group-hover:shadow-[0_0_40px_rgba(168,85,247,0.15)]" };
};

const ProductCard = ({ id, name, flavor, price, desc, images, src, stock = 50, category = "news" }: ProductCardProps) => {
  const [imgIndex, setImgIndex] = useState(0);
  const { addItem } = useCart();
  const allImages = [src, ...(images || [])].filter(Boolean);
  const currentImage = allImages[imgIndex % allImages.length];
  const style = getFlavorStyle(name, flavor);

  const nextImg = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (allImages.length > 1) setImgIndex((prev) => (prev + 1) % allImages.length);
  };

  const prevImg = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (allImages.length > 1) setImgIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{
        y: -12,
        scale: 1.01,
        transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
      }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`min-w-[200px] md:min-w-[240px] lg:min-w-[260px] w-full max-w-[280px] rounded-[20px] overflow-hidden border border-white/10 bg-transparent relative group transition-all duration-500 snap-center flex flex-col ${style.glow}`}
      style={{ boxShadow: "0 15px 40px -12px rgba(0,0,0,0.5)" }}
    >
      <div className={`absolute inset-0 bg-gradient-to-b ${style.bg} opacity-40 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />

      <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-1000 pointer-events-none z-30">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1500ms] ease-in-out" />
      </div>

      <div className="absolute top-5 left-5 z-20 flex items-center gap-2 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full shadow-xl">
        <Sparkles size={10} className={`${style.text} animate-pulse`} />
        <span className="text-[7px] font-bold tracking-[0.2em] text-white uppercase">{style.badge}</span>
      </div>

      <div className="relative w-full aspect-[4/4.5] overflow-hidden flex items-center justify-center p-4">
        <Link href={`/product/${id}`} className="absolute inset-0 z-10 cursor-pointer" />

        <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-80 transition-all duration-700">
          <div className={`w-3/4 h-3/4 rounded-full blur-[80px] ${style.bg.split(' ')[0].replace('from-', 'bg-').replace('/10', '/40')} group-hover:scale-125 transition-transform duration-1000`} />
        </div>

        <AnimatePresence mode="wait">
          <motion.img
            key={currentImage}
            src={currentImage}
            alt={name}
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 1.1, rotate: 2 }}
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full h-full object-cover rounded-[20px] relative z-10 transition-transform duration-1000 drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)]"
            style={{ imageRendering: '-webkit-optimize-contrast' }}
          />
        </AnimatePresence>

        {allImages.length > 1 && (
          <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-30 pointer-events-none">
            <button onClick={prevImg} className="p-2.5 bg-black/40 backdrop-blur-md border border-white/10 rounded-full text-white hover:bg-white hover:text-black transition-all pointer-events-auto shadow-2xl active:scale-90">
              <ChevronLeft size={18} />
            </button>
            <button onClick={nextImg} className="p-2.5 bg-black/40 backdrop-blur-md border border-white/10 rounded-full text-white hover:bg-white hover:text-black transition-all pointer-events-auto shadow-2xl active:scale-90">
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>

      <div className="relative z-20 p-6 pt-2 flex flex-col justify-between flex-grow bg-transparent">
        <div>
          <span className={`text-[8px] font-bold tracking-[0.4em] uppercase block mb-1 ${style.text} group-hover:tracking-[0.5em] transition-all duration-500`}>{flavor}</span>
          <h3 className="text-lg md:text-xl font-light tracking-widest text-white mb-1 truncate w-full uppercase drop-shadow-sm group-hover:text-pink-100 transition-colors">{name}</h3>
          <p className="text-gray-400/80 font-light text-[9px] leading-relaxed mb-3 line-clamp-2 italic tracking-wide group-hover:text-gray-300 transition-colors">{`"${desc}"`}</p>
          <div className="flex items-baseline gap-2">
            <span className="block text-xl md:text-2xl font-thin text-white tracking-tighter drop-shadow-sm">{price}</span>
            <span className="text-[9px] text-gray-500 line-through opacity-0 group-hover:opacity-100 transition-opacity duration-700">
              {price && !isNaN(parseFloat(price.toString().replace(/[^0-9,.]/g, '').replace(',', '.'))) 
                ? `R$ ${(parseFloat(price.toString().replace(/[^0-9,.]/g, '').replace(',', '.')) * 1.2).toFixed(2).replace('.', ',')}` 
                : ''}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 mt-6">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => addItem({ id, name, flavor, price, desc, images: allImages as string[], src: allImages[0] as string, stock, category })}
            className={`w-full bg-transparent border-2 ${style.border} text-white py-4 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all duration-500 shadow-lg flex items-center justify-center gap-3 group/btn relative overflow-hidden`}
          >
            <span className="relative z-10">Comprar agora</span>
            <ShoppingBag size={14} className="relative z-10 group-hover/btn:text-pink-500 transition-colors" />
          </motion.button>

          <Link
            href={`/product/${id}`}
            className="w-full text-center text-gray-500 py-1 text-[9px] font-medium uppercase tracking-[0.2em] hover:text-white hover:tracking-[0.3em] transition-all"
          >
            Ver detalhes
          </Link>
        </div>
      </div>
    </motion.div>
  );
};



const ProductRow = ({
  items,
  title,
  benefits,
  backgroundImage
}: {
  items: any[];
  title?: string;
  benefits?: string[];
  backgroundImage?: string;
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener("scroll", checkScroll);
      checkScroll();
      setTimeout(checkScroll, 1000);
      return () => el.removeEventListener("scroll", checkScroll);
    }
  }, [items]);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = direction === "left" ? -clientWidth : clientWidth;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const hasBackground = !!backgroundImage;

  return (
    <div className={hasBackground ? "relative w-full py-8 md:py-12" : "relative w-full space-y-12"}>
      {hasBackground && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={backgroundImage}
            alt="Section background"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#07070b] via-transparent to-[#07070b]" />
        </div>
      )}

      <div className="max-w-[1440px] mx-auto px-4 md:px-8 relative z-10 space-y-12">
        <div className="space-y-8">
          {title && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-1 h-6 bg-gradient-to-b from-pink-500 to-transparent rounded-full shadow-[0_0_20px_rgba(236,72,153,0.3)]" />
                <h3 className="text-lg md:text-xl font-light tracking-[0.2em] text-white uppercase italic drop-shadow-lg">{title}</h3>
              </div>
              <div className="hidden md:flex items-center gap-3">
                <button
                  onClick={() => scroll("left")}
                  disabled={!canScrollLeft}
                  className={`p-3 rounded-full border border-white/10 transition-all duration-300 ${canScrollLeft ? "text-white bg-white/5 hover:bg-white hover:text-black hover:border-transparent" : "text-gray-700 bg-transparent cursor-not-allowed opacity-20"}`}
                >
                  <ChevronLeft size={18} strokeWidth={1.5} />
                </button>
                <button
                  onClick={() => scroll("right")}
                  disabled={!canScrollRight}
                  className={`p-3 rounded-full border border-white/10 transition-all duration-300 ${canScrollRight ? "text-white bg-white/5 hover:bg-white hover:text-black hover:border-transparent" : "text-gray-700 bg-transparent cursor-not-allowed opacity-20"}`}
                >
                  <ChevronRight size={18} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          )}

          <div className="relative -mx-4 md:-mx-8 px-4 md:px-8">
            <div
              ref={scrollRef}
              className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4 pt-2 no-scrollbar"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {items.map((item) => (
                <ProductCard key={item.id} {...item} />
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 divide-x-0 md:divide-x divide-white/5 opacity-80">
          <div className="flex flex-col items-center justify-center gap-3 text-center px-4">
            <Sparkles size={24} strokeWidth={1} className="text-pink-500/80" />
            <span className="text-[9px] font-bold tracking-[0.2em] text-gray-400 uppercase italic">
              {benefits?.[0] || "BRILHO INTENSO"}
            </span>
          </div>
          <div className="flex flex-col items-center justify-center gap-3 text-center px-4">
            <Droplets size={24} strokeWidth={1} className="text-pink-500/80" />
            <span className="text-[9px] font-bold tracking-[0.2em] text-gray-400 uppercase italic">
              {benefits?.[1] || "HIDRATAÇÃO PROLONGADA"}
            </span>
          </div>
          <div className="flex flex-col items-center justify-center gap-3 text-center px-4">
            <Heart size={24} strokeWidth={1} className="text-pink-500/80" />
            <span className="text-[9px] font-bold tracking-[0.2em] text-gray-400 uppercase italic">
              {benefits?.[2] || "SENSAÇÃO CONFORTÁVEL"}
            </span>
          </div>
          <div className="flex flex-col items-center justify-center gap-3 text-center px-4">
            <Star size={24} strokeWidth={1} className="text-pink-500/80" />
            <span className="text-[9px] font-bold tracking-[0.2em] text-gray-400 uppercase italic">
              {benefits?.[3] || "FRAGRÂNCIAS IRRESISTÍVEIS"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ProductShowcaseProps {
  title?: string;
  subtitle?: string;
  items: any[];
  id?: string;
  models?: any[];
}

export default function ProductShowcase({ title, subtitle, items, id, models }: ProductShowcaseProps) {
  if (!items || items.length === 0) return null;

  const activeModels = models?.filter((m: any) => m.active && items.some((item: any) => item.modelId === m.id)) || [];
  const availableItems = items.filter((item: any) => 
    (item.stock || 0) > 0 && 
    item.name !== "NOVO PRODUTO" && 
    item.price !== "R$ 0,00"
  );

  const groups = activeModels.map((model: any) => ({
    model,
    products: availableItems.filter((item: any) => item.modelId === model.id)
  })).filter((g: any) => g.products.length > 0);

  const orphanProducts = availableItems.filter((item: any) => !item.modelId);
  const isCorporal = title?.toLowerCase().includes("corporal");
  const isLabial = title?.toLowerCase().includes("labial") || title?.toLowerCase().includes("gloss");
  const sectionBg = isCorporal ? "/sessoes/corpo.png" : (isLabial ? "/sessoes/labial.jpeg" : null);

  return (
    <section id={id || "shop"} className="pt-16 md:pt-24 pb-12 md:pb-20 bg-[#07070b] overflow-hidden relative">
      {sectionBg && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={sectionBg}
            alt="Section background"
            className="w-full h-full object-cover object-center"
            style={{ imageRendering: '-webkit-optimize-contrast' }}
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#07070b] via-transparent to-[#07070b]" />
        </div>
      )}
      {!sectionBg && (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1a0f17] via-[#07070b] to-[#07070b] pointer-events-none" />
      )}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none mix-blend-screen" />

      <div className="max-w-[1440px] mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-pink-500 font-bold tracking-[0.5em] text-[10px] uppercase drop-shadow-[0_0_15px_rgba(236,72,153,0.3)]">
              GAROYAL BEAUTY
            </span>
            <h2 className="text-xl md:text-3xl lg:text-5xl font-thin tracking-tighter text-white leading-[1] uppercase drop-shadow-lg">
              {title || "GLOSS COLLECTION"}
            </h2>
            <p className="text-gray-400 font-light text-xs md:text-sm tracking-widest italic pt-1">
              {subtitle || "Brilho que realça. Cores que conquistam. Sabores que encantam. ✨"}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-12 md:space-y-18 relative z-10 w-full">
        {groups.map((group: any) => {
          return (
            <ProductRow
              key={group.model.id}
              title={group.model.name}
              items={group.products}
              backgroundImage={undefined}
              benefits={[
                group.model.benefit1 || "",
                group.model.benefit2 || "",
                group.model.benefit3 || "",
                group.model.benefit4 || ""
              ]}
            />
          );
        })}

        {orphanProducts.length > 0 && (
          <ProductRow
            title={groups.length > 0 ? "Outros Produtos" : undefined}
            items={orphanProducts}
          />
        )}
      </div>
    </section>
  );
}
