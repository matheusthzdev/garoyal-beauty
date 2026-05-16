"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const HERO_ITEMS = [
  {
    id: "hero-baunilha",
    name: "Baunilha",
    flavor: "Baunilha",
    price: "R$ 59,00",
    desc: "Aroma doce e sofisticado de Baunilha para lábios irresistíveis e super hidratados.",
    src: "/gloss/Baunilha.png",
    video: "/gloss/backgroundvideo/baunilha.mp4"
  },
  {
    id: "hero-cereja",
    name: "Cereja",
    flavor: "Cereja",
    price: "R$ 59,00",
    desc: "O toque vibrante e sedutor da Cereja com brilho espelhado e hidratação intensa.",
    src: "/gloss/Cereja.png",
    video: "/gloss/backgroundvideo/cereja.mp4"
  },
  {
    id: "hero-chiclete",
    name: "Chiclete",
    flavor: "Chiclete",
    price: "R$ 59,00",
    desc: "A nostalgia doce do Chiclete em uma fórmula ultra brilhante que dura o dia todo.",
    src: "/gloss/Chiclete.png",
    video: "/gloss/backgroundvideo/chiclete.mp4"
  },
  {
    id: "hero-chocolate",
    name: "Chocolate",
    flavor: "Chocolate",
    price: "R$ 59,00",
    desc: "Aromas irresistíveis de Chocolate em uma fórmula cremosa que nutre os seus lábios.",
    src: "/gloss/Chocolate.png",
    video: "/gloss/backgroundvideo/chocolate.mp4"
  },
  {
    id: "hero-morango",
    name: "Morango",
    flavor: "Morango",
    price: "R$ 59,00",
    desc: "O frescor clássico do Morango para realçar a beleza natural com um brilho radiante.",
    src: "/gloss/Morango.png",
    video: "/gloss/backgroundvideo/morango.mp4"
  },
  {
    id: "hero-tutifruti",
    name: "TutiFruti",
    flavor: "TutiFruti",
    price: "R$ 59,00",
    desc: "Mix tropical de frutas com brilho arco-íris e leveza para o seu dia a dia.",
    src: "/gloss/Tutifruti.png",
    video: "/gloss/backgroundvideo/tutifruti.mp4"
  }
];

export default function GlossHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [radius, setRadius] = useState(360);
  const [isClient, setIsClient] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [rotationOffset, setRotationOffset] = useState(0);

  const scrollToProducts = () => {
    const el =
      document.getElementById("novidades") ||
      document.querySelector("[id^='col-']") ||
      document.getElementById("gloss") ||
      document.getElementById("news");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    setIsClient(true);
    const handleResize = () => {
      setRadius(window.innerWidth < 1024 ? 135 : 360);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotationOffset((prev) => (prev + 0.05) % 360);
    }, 20);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  }, [activeIndex]);

  const currentProduct = HERO_ITEMS[activeIndex];

  return (
    <section className="relative h-[85vh] md:h-[88vh] w-full flex items-center justify-center overflow-hidden bg-black uppercase">
      <motion.div
        key="brand-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="absolute inset-0 z-0 pointer-events-none">
          <AnimatePresence mode="wait">
            <motion.video
              ref={videoRef}
              key={currentProduct.video}
              src={currentProduct.video}
              autoPlay
              muted
              playsInline
              onEnded={(e) => e.currentTarget.pause()}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full object-cover object-[85%_center] lg:object-center"
              style={{ filter: "brightness(0.7)" }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/90" />
        </div>

        <div className="container mx-auto px-6 md:px-12 lg:px-24 z-20 flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-20 h-full py-12 lg:py-0">
          <div className="w-full lg:w-1/2 flex flex-col justify-center lg:items-start space-y-4 lg:space-y-12 order-1 lg:order-1 pt-12 lg:pt-0">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-1 text-center lg:text-left"
            >
              <span className="text-white/40 font-bold tracking-[0.6em] text-[10px] md:text-[12px] uppercase block drop-shadow-lg leading-tight">
                Beauty & Lifestyle
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-9xl font-thin tracking-tighter text-white leading-[0.85] drop-shadow-2xl uppercase">
                Garoyal<br />
                <span className="text-pink-500">Beauty</span>
              </h1>
            </motion.div>

            <motion.div
              key={currentProduct.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="hidden lg:block relative group p-8 md:p-10 rounded-[2.5rem] bg-white/5 backdrop-blur-3xl border border-white/10 shadow-2xl overflow-hidden max-w-lg"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 blur-[60px] rounded-full -mr-16 -mt-16" />
              <div className="relative space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <h2 className="text-2xl md:text-3xl font-light tracking-tight text-white uppercase italic">{currentProduct.name}</h2>
                    <span className="text-[9px] font-bold tracking-[0.3em] text-pink-500 uppercase">/ {currentProduct.flavor}</span>
                  </div>
                  <p className="text-white/50 text-xs md:text-sm leading-relaxed font-light tracking-wide italic">&quot;{currentProduct.desc}&quot;</p>
                </div>
                <div className="pt-6 flex items-center gap-8">
                  <button
                    onClick={scrollToProducts}
                    className="px-10 py-5 bg-white text-black rounded-full text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-pink-600 hover:text-white transition-all active:scale-95"
                  >
                    COMPRE AGORA
                  </button>
                  <div className="flex flex-col border-l border-white/10 pl-6">
                    <span className="text-2xl font-light text-white">{currentProduct.price}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="w-full lg:w-1/2 relative h-[250px] md:h-[400px] lg:h-full flex items-center justify-center order-2 lg:order-2">
            {isClient && (
              <div className="relative w-full h-full flex items-center justify-center">
                <div className="absolute inset-0 flex items-center justify-center">
                  {HERO_ITEMS.map((prod, idx) => {
                    const baseAngle = (idx - activeIndex) * (360 / HERO_ITEMS.length);
                    const angle = (baseAngle + rotationOffset) * (Math.PI / 180);
                    const isMobile = window.innerWidth < 768;
                    const x = Math.sin(angle) * (isMobile ? radius * 1.05 : radius * 1.15);
                    const y = Math.cos(angle) * (isMobile ? radius * 0.22 : radius * 0.35);
                    const isActive = idx === activeIndex;

                    return (
                      <motion.button
                        key={prod.id}
                        onClick={(e) => { e.stopPropagation(); setActiveIndex(idx); }}
                        animate={{
                          x,
                          y,
                          scale: isActive ? (isMobile ? 1.3 : 1.7) : (isMobile ? 0.65 : 0.85),
                          zIndex: Math.round(y * -1) + 100,
                          filter: isActive ? "brightness(1.1) saturate(1.1)" : `brightness(${0.4 + (y / radius) * 0.6})`,
                        }}
                        transition={{ type: "spring", damping: 25, stiffness: 70 }}
                        style={{
                          position: "absolute",
                          width: isMobile ? "80px" : "160px",
                          height: isMobile ? "130px" : "240px",
                          touchAction: "none"
                        }}
                        className="flex flex-col items-center justify-center outline-none bg-transparent border-none"
                      >
                        <img src={prod.src} alt={prod.name} className="w-full h-full object-contain filter drop-shadow-[0_15px_40px_rgba(0,0,0,0.6)]" />
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="w-full lg:hidden order-3 mb-8">
            <motion.div
              key={currentProduct.id + "-mob"}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-[2rem] bg-white/5 backdrop-blur-3xl border border-white/10 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
                <div className="flex flex-col">
                  <h2 className="text-lg font-light text-white uppercase italic leading-none">{currentProduct.name}</h2>
                  <span className="text-[10px] text-pink-500 font-bold tracking-[0.2em]">{currentProduct.flavor}</span>
                </div>
                <span className="text-xl font-light text-white">{currentProduct.price}</span>
              </div>
              <button
                onClick={scrollToProducts}
                className="w-full py-4 bg-white text-black rounded-full text-[10px] font-bold tracking-[0.2em] uppercase active:scale-95 flex items-center justify-center gap-3 shadow-xl leading-none"
              >
                COMPRE AGORA
              </button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
