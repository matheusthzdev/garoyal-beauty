"use client";
import React from "react";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";

/* ─── Gallery Images ─── */
const GALLERY_IMAGES = [
    "/galeria/glossled/1.jpeg",
    "/galeria/glossled/2.png",
    "/galeria/glossled/3.png",
    "/galeria/glossled/4.png",
    "/galeria/glossled/5.png",
    "/galeria/glossled/6.jpeg",
    "/galeria/glossled/7.png",
    "/galeria/glossled/8.png",
    "/galeria/glossled/9.png",
];

// Duplicating for seamless loop
const DUPLICATED_IMAGES = [...GALLERY_IMAGES, ...GALLERY_IMAGES];

export default function OwnerGallery() {
    return (
        <div className="w-full mx-auto mt-20 mb-16 overflow-hidden">
            {/* ── Header ── */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center mb-12"
            >
                <div className="flex items-center gap-3 mb-3">
                    <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-pink-500" />
                    <Camera size={16} className="text-pink-500 drop-shadow-[0_0_10px_rgba(236,72,153,0.8)]" />
                    <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-pink-500" />
                </div>
                <h3
                    className="text-white uppercase tracking-tighter mb-1"
                    style={{
                        fontSize: "42px",
                        fontWeight: 300,
                        fontFamily: "var(--font-bodoni), serif",
                    }}
                >
                    GALERIA
                </h3>
                <span
                    className="drop-shadow-[0_0_15px_rgba(236,72,153,0.5)]"
                    style={{
                        fontSize: "32px",
                        fontStyle: "italic",
                        color: "#ec4899",
                        fontFamily: "var(--font-bodoni), serif",
                    }}
                >
                    Gloss Led
                </span>
            </motion.div>

            {/* ── Infinite Marquee Container ── */}
            <div className="relative flex overflow-hidden py-10">
                {/* Neon Spin Keyframes */}
                <style jsx global>{`
                    @keyframes galleryNeonSpin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                    @keyframes marqueeScroll {
                        0% { transform: translateX(0); }
                        100% { transform: translateX(calc(-380px * 9 - 20px * 9)); }
                    }
                `}</style>

                <motion.div
                    className="flex gap-5 flex-nowrap"
                    animate={{
                        x: [0, -(380 * 9 + 20 * 9)],
                    }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 40,
                            ease: "linear",
                        },
                    }}
                >
                    {DUPLICATED_IMAGES.map((src, i) => (
                        <div
                            key={i}
                            className="flex-shrink-0 relative rounded-2xl overflow-hidden group"
                            style={{
                                width: "380px",
                                height: "480px",
                            }}
                        >
                            {/* ── NEON ROTATING BORDER (CSS MASK) ── */}
                            <div
                                style={{
                                    position: 'absolute',
                                    inset: '0',
                                    borderRadius: 'inherit',
                                    padding: '2px',
                                    overflow: 'hidden',
                                    pointerEvents: 'none',
                                    zIndex: 25,
                                    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                                    WebkitMaskComposite: 'xor',
                                    maskComposite: 'exclude' as any,
                                    opacity: 0.8,
                                    filter: 'drop-shadow(0 0 3px #ec4899) drop-shadow(0 0 8px #ec4899)',
                                }}
                            >
                                <div
                                    style={{
                                        position: 'absolute',
                                        top: '-50%',
                                        left: '-50%',
                                        width: '200%',
                                        height: '200%',
                                        background: `conic-gradient(from 0deg, transparent 0deg, transparent 60deg, rgba(236,72,153,0.1) 90deg, rgba(236,72,153,0.5) 115deg, #ec4899 125deg, #ffffff 130deg, #ec4899 135deg, rgba(236,72,153,0.5) 145deg, transparent 150deg, transparent 240deg, rgba(236,72,153,0.1) 270deg, rgba(236,72,153,0.5) 295deg, #ec4899 305deg, #ffffff 310deg, #ec4899 315deg, rgba(236,72,153,0.5) 325deg, transparent 330deg, transparent 360deg)`,
                                        animation: 'galleryNeonSpin 5s linear infinite',
                                        transformOrigin: 'center center',
                                    }}
                                />
                            </div>

                            {/* Static border (background) */}
                            <div
                                className="absolute inset-0 rounded-2xl pointer-events-none z-10"
                                style={{
                                    border: "1px solid rgba(255,0,113,0.15)",
                                }}
                            />

                            {/* Image */}
                            <img
                                src={src}
                                alt={`Garoyal Beauty - Galeria ${i + 1}`}
                                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                                style={{ objectPosition: '85% center' }}
                                draggable={false}
                            />

                            {/* Bottom gradient overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />

                            {/* Hover label */}
                            <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-20">
                                <span className="text-[9px] font-bold tracking-[0.3em] text-pink-400 uppercase">
                                    GAROYAL BEAUTY
                                </span>
                                <p className="text-white/80 text-[10px] tracking-wider mt-1 font-light">
                                    #GaroyalGlow
                                </p>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
