"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X, Search } from "lucide-react";
import { useCart } from "@/context/CartContext";


const NAV_LINKS = [
  { href: "/", label: "Início" },
  { href: "/#news", label: "Coleções" },
  { href: "https://wa.me/5551993156969?text=Olá! Gostaria de saber mais sobre os produtos Garoyal Beauty.", label: "Contato", isExternal: true },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [allProducts, setAllProducts] = useState<any[]>([]);
  const { setIsCartOpen, totalItems } = useCart();
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);

    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        // Dynamically integrate products from all sections defined in the database
        const productKeys = (data.sections || []).map((s: any) => s.id);
        const integrated = productKeys.flatMap((key: string) => data[key] || []);
        setAllProducts(integrated);
      })
      .catch(() => {});

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) searchInputRef.current.focus();
  }, [isSearchOpen]);

  const filteredProducts =
    searchQuery.length > 0
      ? allProducts
          .filter(
            (p) =>
              p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
              p.flavor?.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .slice(0, 5)
      : [];

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const isDarkBg = isScrolled || isSearchOpen || isMobileMenuOpen;
  const textColor = isDarkBg ? "text-gray-900" : "text-white";
  const borderColor = isDarkBg ? "border-gray-100" : "border-white/20";

  return (
    <>
      {/* ────────── NAVBAR ────────── */}
      <nav
        className={`absolute top-0 w-full z-50 transition-all duration-500 ${
          isScrolled || isSearchOpen || isMobileMenuOpen
            ? "bg-white/95 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
      >
        {/* Main bar */}
        <div className="flex items-center justify-between px-5 md:px-16 h-16 md:h-20">

          {/* LEFT — hamburger (mobile) + links (desktop) */}
          <div className="flex items-center gap-4 md:gap-12">
            {/* Hamburger — mobile only */}
            <button
              onClick={() => { setIsMobileMenuOpen(!isMobileMenuOpen); setIsSearchOpen(false); }}
              className={`md:hidden ${textColor} hover:text-pink-500 transition-colors p-1`}
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Desktop links */}
            <div className={`hidden md:flex items-center gap-10 text-[10px] font-bold tracking-[0.3em] uppercase ${textColor} border-l ${borderColor} pl-12 transition-colors duration-500`}>
              {NAV_LINKS.map((l) => (
                l.isExternal ? (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition-colors cursor-pointer">
                    {l.label}
                  </a>
                ) : (
                  <Link key={l.href} href={l.href} className="hover:text-pink-500 transition-colors">
                    {l.label}
                  </Link>
                )
              ))}
            </div>
          </div>

          {/* CENTER — Logo */}
          <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none">
            <Link href="/" className="flex flex-col items-center group pointer-events-auto">
              <h1 className={`text-xl md:text-2xl font-light tracking-[0.45em] uppercase group-hover:text-pink-500 transition-colors duration-500 ${textColor}`}>
                Garoyal
              </h1>
              <span className="text-[7px] md:text-[8px] font-bold tracking-[0.7em] text-pink-500 uppercase -mt-0.5 ml-1">
                Beauty
              </span>
            </Link>
          </div>

          {/* RIGHT — Search + Cart */}
          <div className="flex items-center gap-4 md:gap-8">
            {/* Search toggle */}
            <button
              onClick={() => { 
                const newState = !isSearchOpen;
                setIsSearchOpen(newState); 
                setSearchQuery(""); 
                setIsMobileMenuOpen(false); 
                
                if (newState) {
                  // Refresh products when opening search to ensure latest data
                  fetch("/api/products")
                    .then((res) => res.json())
                    .then((data) => {
                      const productKeys = (data.sections || []).map((s: any) => s.id);
                      const integrated = productKeys.flatMap((key: string) => data[key] || []);
                      setAllProducts(integrated);
                    });
                }
              }}
              className={`${textColor} hover:text-pink-500 transition-colors p-1`}
              aria-label="Buscar"
            >
              {isSearchOpen ? <X size={20} /> : <Search size={20} />}
            </button>

            {/* Cart */}
            <button
              onClick={() => setIsCartOpen(true)}
              className={`relative ${textColor} hover:text-pink-500 transition-colors p-1`}
              aria-label="Carrinho"
            >
              <ShoppingBag size={22} />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-pink-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white"
                >
                  {totalItems}
                </motion.span>
              )}
            </button>
          </div>
        </div>

        {/* Search bar (full-width below nav, all devices) */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-gray-100 bg-white/95 backdrop-blur-md"
            >
              <div className="relative px-5 md:px-16 py-4 max-w-2xl mx-auto">
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="PESQUISAR PRODUTOS..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-b border-gray-200 pb-2 text-sm font-light tracking-[0.2em] uppercase outline-none focus:border-pink-500 transition-all text-center placeholder:text-gray-300"
                />

                <AnimatePresence>
                  {searchQuery.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute left-4 right-4 mt-2 bg-white border border-gray-100 rounded-[1.5rem] shadow-2xl overflow-hidden p-4 space-y-3 z-50"
                    >
                      {filteredProducts.length > 0 ? (
                        filteredProducts.map((p) => (
                          <Link
                            key={p.id}
                            href={`/product/${p.id}`}
                            onClick={() => { setIsSearchOpen(false); setSearchQuery(""); }}
                            className="flex items-center gap-4 p-2 hover:bg-gray-50 rounded-2xl transition-all group"
                          >
                            <div className="w-10 h-14 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                              <img src={p.src} className="w-full h-full object-cover" alt={p.name} />
                            </div>
                            <div className="flex flex-col text-left">
                              <span className="text-[10px] font-bold tracking-widest text-gray-900 uppercase group-hover:text-pink-500 transition-colors">
                                {p.name}
                              </span>
                              <span className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">
                                {p.flavor} / {p.price}
                              </span>
                            </div>
                          </Link>
                        ))
                      ) : (
                        <div className="py-4 text-center">
                          <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">
                            Nenhum resultado encontrado
                          </span>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ────────── MOBILE MENU DRAWER ────────── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMobileMenu}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 md:hidden"
            />

            {/* Side drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 250 }}
              className="fixed top-0 left-0 h-full w-72 bg-white z-50 md:hidden flex flex-col pt-24 pb-12 px-8 shadow-2xl"
            >
              {/* Logo inside drawer */}
              <div className="mb-10 flex flex-col items-start">
                <span className="text-2xl font-light tracking-[0.45em] text-gray-900 uppercase">Garoyal</span>
                <span className="text-[8px] font-bold tracking-[0.7em] text-pink-500 uppercase ml-0.5">Beauty</span>
              </div>

              <div className="flex flex-col gap-2">
                {NAV_LINKS.map((l, i) => (
                  <motion.div
                    key={l.label}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    {l.isExternal ? (
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={closeMobileMenu}
                        className="block py-4 text-sm font-bold tracking-[0.3em] uppercase text-gray-700 hover:text-pink-500 transition-colors border-b border-gray-50"
                      >
                        {l.label}
                      </a>
                    ) : (
                      <Link
                        href={l.href}
                        onClick={closeMobileMenu}
                        className="block py-4 text-sm font-bold tracking-[0.3em] uppercase text-gray-700 hover:text-pink-500 transition-colors border-b border-gray-50"
                      >
                        {l.label}
                      </Link>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Close button at bottom */}
              <button
                onClick={closeMobileMenu}
                className="mt-auto flex items-center gap-3 text-[10px] font-bold tracking-widest text-gray-400 hover:text-gray-900 transition-colors uppercase"
              >
                <X size={14} /> Fechar Menu
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
