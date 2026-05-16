"use client";
import React from "react";
import { motion } from "framer-motion";



interface CategoryFilterProps {

  activeFilter: string;
  setActiveFilter: (id: string) => void;
}

export default function CategoryFilter({ activeFilter, setActiveFilter }: CategoryFilterProps) {
  const scrollToSection = (id: string) => {
    setActiveFilter(id);
    if (id === "all") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(id);
      if (el) {
        // Adjust scroll offset so it doesn't get hidden behind the navbar + this sticky menu
        const offset = 140; 
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  const navItems = [
    { id: "glossled", title: "GLOSS LED" },
    { id: "minigloss", title: "MINI GLOSS" },
    { id: "capilar", title: "Capilar / Cílios" },
    { id: "corporal", title: "BODY CARE PREMIUM" }
  ];

  return (
    <div className="w-full bg-transparent border-b border-white/5 sticky top-0 z-40 flex justify-center backdrop-blur-md">
      <div className="flex items-center gap-6 md:gap-10 px-6 overflow-x-auto no-scrollbar w-full max-w-7xl justify-start md:justify-center">
        <button
          onClick={() => scrollToSection("all")}
          className={`relative py-5 text-[11px] md:text-xs font-bold tracking-[0.15em] uppercase transition-colors whitespace-nowrap ${
            activeFilter === "all" ? "text-pink-500" : "text-gray-400 hover:text-white"
          }`}
        >
          INÍCIO
          {activeFilter === "all" && (
            <motion.div
              layoutId="nav-indicator"
              className="absolute bottom-0 left-0 right-0 h-[2px] bg-pink-500"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
        </button>

        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className={`relative py-5 text-[11px] md:text-xs font-bold tracking-[0.15em] uppercase transition-colors whitespace-nowrap ${
              activeFilter === item.id ? "text-pink-500" : "text-gray-400 hover:text-white"
            }`}
          >
            {item.title}
            {activeFilter === item.id && (
              <motion.div
                layoutId="nav-indicator"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-pink-500"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
