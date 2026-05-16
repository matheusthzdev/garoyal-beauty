"use client";
import React, { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CategoryMenuProps {
  pageId?: string;
}

const MENU_DATA: Record<string, { label: string; href: string }[]> = {
  "novidades": [
    { label: "Novidade", href: "#news" },
    { label: "Promoção", href: "#promo" },
    { label: "Capilar", href: "#capilar" },
    { label: "Gloss Led", href: "#gloss-led" },
    { label: "Mini Gloss", href: "#mini-gloss" },
  ],
  "gloss-radiance": [
    { label: "Gloss Led", href: "#gloss-led" },
    { label: "Mini Gloss", href: "#mini-gloss" },
  ],
  "haircare-3in1": [
    { label: "Loção Capilar", href: "#locao-capilar" },
    { label: "Haircare Spray", href: "#haircare-spray" },
  ],
};

export default function CategoryMenu({ pageId = "novidades" }: CategoryMenuProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  // Fallback to novidades if pageId not found
  const categories = MENU_DATA[pageId] || MENU_DATA["novidades"];

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 10);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.6;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const handleScrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      const navOffset = 100; // Espaço para a navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="w-full bg-white border-b border-gray-100/50 relative group/menu h-[70px] flex items-center overflow-hidden">
      <div className="max-w-screen-2xl mx-auto w-full px-4 md:px-12 relative flex items-center overflow-hidden">

        {/* Left Arrow */}
        <AnimatePresence>
          {showLeftArrow && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="absolute left-0 md:left-4 z-20 h-full flex items-center bg-gradient-to-r from-white via-white to-transparent pr-12"
            >
              <button
                onClick={() => scroll("left")}
                className="p-2 bg-white shadow-lg border border-gray-100 rounded-full text-indigo-900/60 hover:text-indigo-900 transition-all transform hover:scale-110"
              >
                <ChevronLeft size={20} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll Container */}
        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex items-center gap-8 md:gap-12 overflow-x-auto scrollbar-hide py-4 w-full no-scrollbar relative justify-center"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {categories.map((item) => (
            <button
              key={item.label}
              onClick={() => handleScrollTo(item.href)}
              className="whitespace-nowrap text-[13px] font-bold tracking-[0.2em] uppercase text-slate-400 hover:text-black transition-all relative py-2 group/item"
            >
              {item.label}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-pink-500 transition-all duration-300 group-hover/item:w-full" />
            </button>
          ))}
        </div>

        {/* Right Arrow */}
        <AnimatePresence>
          {showRightArrow && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="absolute right-0 md:right-4 z-20 h-full flex items-center bg-gradient-to-l from-white via-white to-transparent pl-12"
            >
              <button
                onClick={() => scroll("right")}
                className="p-2 bg-white shadow-lg border border-gray-100 rounded-full text-green-600/60 hover:text-green-600 transition-all transform hover:scale-110"
              >
                <ChevronRight size={20} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
