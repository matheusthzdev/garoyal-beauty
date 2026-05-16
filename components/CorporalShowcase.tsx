"use client";
import React, { useState, useRef, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import {
    ChevronRight,
    ChevronLeft,
    ShoppingBag,
    Sparkles,
    Droplets,
    Star,
    Heart,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

/* ─── helpers ─── */
const getCorporalAccent = () => {
    // Salmon/Orange theme for Corporal (like Million)
    const hex = "#fb923c"; // orange-400
    const textClass = "text-orange-400";
    const badge = "PREMIUM GLOW";
    const gradientClass = "to-orange-900/30";

    return { hex, text: textClass, badge, gradient: gradientClass };
};

/* ─── Floating particles ─── */
function Particles() {
    const dots = useMemo(
        () =>
            Array.from({ length: 30 }, (_, i) => ({
                id: i,
                x: Math.random() * 100,
                y: Math.random() * 100,
                size: 1 + Math.random() * 3,
                dur: 12 + Math.random() * 20,
                delay: Math.random() * 8,
                opacity: 0.15 + Math.random() * 0.35,
            })),
        []
    );
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {dots.map((d) => (
                <span
                    key={d.id}
                    className="absolute rounded-full bg-orange-400"
                    style={{
                        left: `${d.x}%`,
                        top: `${d.y}%`,
                        width: d.size,
                        height: d.size,
                        opacity: d.opacity,
                        animation: `corporalFloat ${d.dur}s ease-in-out ${d.delay}s infinite alternate`,
                    }}
                />
            ))}
            <style jsx>{`
        @keyframes corporalFloat {
          0% { transform: translateY(0) translateX(0) scale(1); opacity: 0.15; }
          50% { opacity: 0.5; }
          100% { transform: translateY(-60px) translateX(30px) scale(1.5); opacity: 0.1; }
        }
      `}</style>
        </div>
    );
}

/* ─── Mini Card ─── */
function MiniCard({ item }: { item: any }) {
    const { addItem } = useCart();
    const accent = getCorporalAccent();
    const img = item.src || item.images?.[0];

    return (
        <motion.div
            whileHover={{ y: -6, scale: 1.02, boxShadow: `0 0 40px ${accent.hex}aa, inset 0 0 20px ${accent.hex}66` }}
            animate={{ 
                boxShadow: [
                    `0 0 15px ${accent.hex}55, inset 0 0 5px ${accent.hex}22`, 
                    `0 0 25px ${accent.hex}88, inset 0 0 15px ${accent.hex}66`, 
                    `0 0 15px ${accent.hex}55, inset 0 0 5px ${accent.hex}22`
                ] 
            }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex-shrink-0 rounded-3xl overflow-hidden bg-black/80 backdrop-blur-xl transition-all duration-500 text-center snap-center group flex flex-col"
            style={{ 
                width: '185px', 
                height: '365px',
                border: `1px solid ${accent.hex}33`,
            }}
        >
            <div
                style={{
                    position: 'absolute',
                    inset: '0',
                    borderRadius: 'inherit',
                    padding: '2px',
                    overflow: 'hidden',
                    pointerEvents: 'none',
                    zIndex: 20, 
                    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    WebkitMaskComposite: 'xor',
                    maskComposite: 'exclude' as any,
                    opacity: 1,
                    filter: `drop-shadow(0 0 4px ${accent.hex}) drop-shadow(0 0 10px ${accent.hex})`,
                }}
            >
                <div
                    style={{
                        position: 'absolute',
                        top: '-50%',
                        left: '-50%',
                        width: '200%',
                        height: '200%',
                        background: `conic-gradient(from 0deg, transparent 0deg, transparent 60deg, ${accent.hex}22 90deg, ${accent.hex}aa 115deg, ${accent.hex} 125deg, #ffffff 130deg, ${accent.hex} 135deg, ${accent.hex}aa 145deg, transparent 150deg, transparent 240deg, ${accent.hex}22 270deg, ${accent.hex}aa 295deg, ${accent.hex} 305deg, #ffffff 310deg, ${accent.hex} 315deg, ${accent.hex}aa 325deg, transparent 330deg, transparent 360deg)`,
                        animation: 'neonSpinMiniSalmon 4s linear infinite',
                        transformOrigin: 'center center',
                    }}
                />
            </div>

            <Link href={`/product/${item.id}`} className="block relative w-full h-[210px] overflow-hidden rounded-t-3xl">
                <img 
                    src={img} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-125 group-hover:brightness-110 group-hover:contrast-125" 
                    style={{ imageRendering: '-webkit-optimize-contrast' }}
                />
                <motion.div 
                    animate={{ 
                        boxShadow: [
                            `0 0 0px ${accent.hex}00`, 
                            `0 0 12px ${accent.hex}aa`, 
                            `0 0 0px ${accent.hex}00`
                        ] 
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-lg backdrop-blur-md border"
                    style={{ backgroundColor: `${accent.hex}33`, borderColor: accent.hex }}
                >
                    <span className="text-[7px] font-bold tracking-[0.2em] uppercase whitespace-nowrap" style={{ color: accent.hex }}>{accent.badge}</span>
                </motion.div>
            </Link>

            <div className={`flex-grow flex flex-col items-center justify-between px-3 py-5 bg-gradient-to-b from-black/20 via-black/40 ${accent.gradient} rounded-b-3xl`}>
                <div className="space-y-1.5">
                    <span className="text-[8px] font-bold tracking-[0.25em] uppercase block" style={{ color: accent.hex }}>{item.flavor || "PREMIUM"}</span>
                    <h4 className="text-[11px] font-bold uppercase tracking-widest leading-tight px-1 drop-shadow-[0_0_5px_rgba(0,0,0,0.8)]" style={{ color: accent.hex }}>
                        {item.name}
                    </h4>
                </div>
                <div className="w-10 h-[1px] my-1" style={{ backgroundColor: `${accent.hex}66` }} />
                <div className="space-y-0.5">
                    <span className="text-[7px] font-medium opacity-60 tracking-[0.25em] uppercase block" style={{ color: accent.hex }}>A partir de</span>
                    <div className="text-[15px] font-bold tracking-wider" style={{ color: accent.hex }}>
                        {item.price}
                    </div>
                </div>
                <div className="pt-2">
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            addItem({
                                id: item.id,
                                name: item.name,
                                flavor: item.flavor,
                                price: item.price,
                                desc: item.desc,
                                images: [item.src, ...(item.images || [])].filter(Boolean),
                                src: item.src,
                                stock: item.stock || 50,
                                category: item.category || "corporal",
                            });
                        }}
                        className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center transition-all duration-300 border group/btn shadow-[0_4px_15px_rgba(0,0,0,0.3)]"
                        style={{ borderColor: `${accent.hex}40`, color: accent.hex }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = accent.hex;
                            e.currentTarget.style.borderColor = accent.hex;
                            e.currentTarget.style.color = '#fff';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                            e.currentTarget.style.borderColor = `${accent.hex}40`;
                            e.currentTarget.style.color = accent.hex;
                        }}
                    >
                        <ShoppingBag size={14} className="transition-transform group-hover/btn:scale-110" />
                    </button>
                </div>
            </div>
        </motion.div>
    );
}

/* ─── Carousel Wrapper ─── */
function ProductCarousel({ title, items, scrollRef, onScroll, canLeft, canRight }: any) {
    if (!items.length) return null;
    const accentHex = '#fb923c';
    return (
        <div style={{ maxWidth: '820px', width: '100%' }} className="space-y-6 relative">
            <div className="relative flex items-center justify-center px-4">
                <div className="flex flex-col items-center text-center">
                    <span className="text-[14px] font-bold tracking-[0.4em] text-white uppercase mb-1">
                        {title}
                    </span>
                    <span className="text-[10px] font-bold tracking-[0.4em] uppercase" style={{ color: '#fb923c', filter: `drop-shadow(0 0 10px rgba(251,146,60,0.9))` }}>
                        BODY SPLASH / BRUMA
                    </span>
                </div>
            </div>

            <div className="relative w-full flex items-center">
                <button
                    onClick={() => onScroll("left")}
                    disabled={!canLeft}
                    className={`absolute left-0 -ml-4 z-40 p-3 rounded-full border transition-all duration-300 bg-[#0c0c0c]/80 backdrop-blur-md`}
                    style={canLeft ? {
                        borderColor: accentHex,
                        color: accentHex,
                        boxShadow: `0 0 15px rgba(251,146,60,0.5)`,
                    } : {
                        borderColor: `rgba(251,146,60,0.2)`,
                        color: `rgba(251,146,60,0.2)`,
                        cursor: 'not-allowed',
                        opacity: 0,
                    }}
                >
                    <ChevronLeft size={20} />
                </button>

                <div
                    ref={scrollRef}
                    className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar px-6 w-full"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                >
                    {items.map((item: any) => (
                        <MiniCard key={item.id} item={item} />
                    ))}
                </div>

                <button
                    onClick={() => onScroll("right")}
                    disabled={!canRight}
                    className={`absolute right-0 -mr-4 z-40 p-3 rounded-full border transition-all duration-300 bg-[#0c0c0c]/80 backdrop-blur-md`}
                    style={canRight ? {
                        borderColor: accentHex,
                        color: accentHex,
                        boxShadow: `0 0 15px rgba(251,146,60,0.5)`,
                    } : {
                        borderColor: `rgba(251,146,60,0.2)`,
                        color: `rgba(251,146,60,0.2)`,
                        cursor: 'not-allowed',
                        opacity: 0,
                    }}
                >
                    <ChevronRight size={20} />
                </button>
            </div>
        </div>
    );
}

interface CorporalShowcaseProps {
    title?: string;
    subtitle?: string;
    items: any[];
    id?: string;
    models?: any[];
}

export default function CorporalShowcase({ subtitle, items }: CorporalShowcaseProps) {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [scrollState, setScrollState] = useState({ left: false, right: true });

    const available = items.filter((i: any) => 
        (i.stock || 0) > 0 && 
        i.name !== "NOVO PRODUTO" && 
        i.price !== "R$ 0,00"
    );

    const checkScroll = () => {
        if (scrollRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
            setScrollState({ left: scrollLeft > 10, right: scrollLeft < scrollWidth - clientWidth - 10 });
        }
    };

    const handleScroll = (dir: "left" | "right") => {
        if (!scrollRef.current) return;
        const amount = dir === "left" ? -350 : 350;
        scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
    };

    useEffect(() => {
        const el = scrollRef.current;
        if (el) {
            el.addEventListener("scroll", checkScroll);
            checkScroll();
            const timer = setTimeout(checkScroll, 500);
            return () => {
                el.removeEventListener("scroll", checkScroll);
                clearTimeout(timer);
            };
        }
    }, [available]);

    const accentHex = "#fb923c";

    return (
        <section id="corporal" className="relative py-16 md:py-24 bg-[#07070b] overflow-hidden flex flex-col items-center">
            <style>{`
                @keyframes neonSpinCorporal {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                @keyframes neonSpinMiniSalmon {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}</style>
            
            <div
                className="absolute inset-0 z-0 pointer-events-none opacity-50"
                style={{
                    backgroundImage: 'url("/sessoes/corpo.png")',
                    backgroundSize: 'cover',
                    backgroundPosition: '85% center',
                    backgroundRepeat: 'no-repeat'
                }}
            />
            <Particles />

            <div 
                className="mx-auto relative w-full xl:w-[1500px] max-w-[calc(100%-32px)] xl:max-w-[calc(100%-80px)] h-auto xl:h-[620px]"
                style={{
                    borderRadius: '42px',
                    border: `1px solid ${accentHex}33`,
                }}
            >
                {/* ── NEON ROTATING BORDER ── */}
                <div
                    style={{
                        position: 'absolute',
                        inset: '-3px',
                        borderRadius: '45px',
                        padding: '3px',
                        overflow: 'hidden',
                        pointerEvents: 'none',
                        zIndex: 20, 
                        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        WebkitMaskComposite: 'xor',
                        maskComposite: 'exclude' as any,
                        opacity: 1,
                        filter: `drop-shadow(0 0 6px ${accentHex}) drop-shadow(0 0 15px ${accentHex}) drop-shadow(0 0 30px ${accentHex})`,
                    }}
                >
                    <div
                        style={{
                            position: 'absolute',
                            top: '-50%',
                            left: '-50%',
                            width: '200%',
                            height: '200%',
                            background: `conic-gradient(from 0deg, transparent 0deg, transparent 30deg, ${accentHex}1a 60deg, ${accentHex}99 100deg, #ffedd5 125deg, #ffffff 130deg, #ffedd5 135deg, ${accentHex}80 145deg, transparent 150deg, transparent 210deg, ${accentHex}1a 240deg, ${accentHex}99 280deg, #ffedd5 305deg, #ffffff 310deg, #ffedd5 315deg, ${accentHex}80 325deg, transparent 330deg, transparent 360deg)`,
                            animation: 'neonSpinCorporal 6s linear infinite',
                            transformOrigin: 'center center',
                        }}
                    />
                </div>

                <div
                    className="relative w-full h-full p-8 xl:p-[56px_64px]"
                    style={{
                        borderRadius: '42px',
                        overflow: 'hidden',
                        zIndex: 10,
                    }}
                >
                    {/* Background Image and Overlay - Desktop */}
                    <div
                        className="absolute inset-0 z-0 pointer-events-none hidden xl:block"
                        style={{
                            backgroundImage: 'url("/sessoes/corporal/card.png")',
                            backgroundSize: '115%',
                            backgroundPosition: '100% center',
                            backgroundRepeat: 'no-repeat'
                        }}
                    >
                        <div
                            className="absolute inset-0"
                            style={{
                                background: 'linear-gradient(90deg, rgba(0,0,0,.85) 0%, rgba(0,0,0,.4) 45%, rgba(0,0,0,.9) 100%)'
                            }}
                        />
                    </div>

                    {/* Background Image and Overlay - Mobile */}
                    <div
                        className="absolute inset-0 z-0 pointer-events-none block xl:hidden"
                        style={{
                            backgroundImage: 'url("/sessoes/corporal/mobile.png")',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat'
                        }}
                    >
                        <div
                            className="absolute inset-0"
                            style={{
                                background: 'linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0.8) 100%)'
                            }}
                        />
                    </div>

                    <div
                        className="relative z-20 w-full h-full flex flex-col xl:grid items-center gap-12 xl:gap-[32px]"
                        style={{
                            gridTemplateColumns: '380px 1fr 550px',
                        }}
                    >
                        <div className="z-30 relative space-y-6 w-full text-center xl:text-left flex flex-col items-center xl:items-start">
                            <div className="space-y-4 flex flex-col items-center xl:items-start">
                                <motion.span
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="text-orange-400 font-bold tracking-[0.4em] text-[10px] uppercase block mb-4"
                                >
                                    Garoyal Beauty
                                </motion.span>

                                <motion.h2
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 }}
                                    className="leading-[0.9] uppercase flex flex-col mb-6 items-center xl:items-start"
                                >
                                    <span
                                        className="text-white tracking-tighter text-[40px] md:text-[48px] xl:text-[64px] leading-none"
                                        style={{
                                            fontWeight: 300,
                                            fontFamily: 'var(--font-bodoni), serif'
                                        }}
                                    >
                                        CORPORAL
                                    </span>
                                    <span
                                        className="drop-shadow-[0_0_15px_rgba(251,146,60,0.4)] text-[32px] md:text-[40px] xl:text-[54px] leading-tight"
                                        style={{
                                            fontStyle: 'italic',
                                            color: '#fb923c',
                                            fontFamily: 'var(--font-bodoni), serif'
                                        }}
                                    >
                                        COLLECTION
                                    </span>
                                </motion.h2>

                                <motion.p
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 }}
                                    className="text-gray-300 font-light text-sm tracking-wide leading-relaxed max-w-xs mb-8"
                                >
                                    {subtitle || "Fragrâncias envolventes e hidratação profunda para um cuidado completo com o seu corpo."}
                                </motion.p>

                                <motion.div
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 }}
                                    className="grid grid-cols-2 gap-x-4 gap-y-5 mb-8 text-left"
                                >
                                    {[
                                        { icon: Sparkles, title: "PERFUMAÇÃO", desc: "Fragrâncias duradouras." },
                                        { icon: Droplets, title: "MACIEZ", desc: "Toque aveludado." },
                                        { icon: Heart, title: "NUTRIÇÃO", desc: "Pele saudável." },
                                        { icon: Star, title: "BRILHO", desc: "Radiância natural." },
                                    ].map((b, i) => (
                                        <div key={i} className="flex flex-col gap-1 items-center xl:items-start text-center xl:text-left">
                                            <div className="flex items-center gap-2">
                                                <b.icon size={14} className="text-orange-400 drop-shadow-[0_0_8px_rgba(251,146,60,0.6)]" />
                                                <span className="text-[9px] font-bold tracking-widest text-white uppercase">{b.title}</span>
                                            </div>
                                            <p className="text-[9px] text-gray-400 font-medium leading-tight">{b.desc}</p>
                                        </div>
                                    ))}
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4 }}
                                    className="pt-2"
                                >
                                    <button className="px-8 py-3 rounded-full border border-orange-500 text-white text-[9px] font-bold tracking-[0.2em] uppercase bg-transparent hover:bg-orange-600 hover:border-orange-600 transition-all duration-300 shadow-[0_0_20px_rgba(251,146,60,0.15)]">
                                        Ver coleção <span className="ml-1">→</span>
                                    </button>
                                </motion.div>
                            </div>
                        </div>

                        <div className="z-10 h-48 xl:h-full pointer-events-none"></div>

                        <div className="z-30 relative flex flex-col justify-center w-full max-w-[100vw]">
                            <ProductCarousel
                                title="BODY CARE PREMIUM"
                                items={available}
                                scrollRef={scrollRef}
                                canLeft={scrollState.left}
                                canRight={scrollState.right}
                                onScroll={handleScroll}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
