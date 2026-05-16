"use client";
import React, { useEffect, useRef } from "react";
import { useScroll } from "framer-motion";
import { Product } from "@/data/products";
import ProductTextOverlays from "./ProductTextOverlays";

interface Props {
  product: Product;
}

export default function ProductScrollEngine({ product }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const TOTAL_FRAMES = 120; // Depending on actual images

  // Preload images
  const imagesRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    const images: HTMLImageElement[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const img = new Image();
        // Zero-padded index: 0001 to 0120
        const indexStr = i.toString().padStart(4, "0");
        img.src = `${product.folderPath}/${indexStr}.jpg`;
        images.push(img);
    }
    imagesRef.current = images;

    const renderFrame = (index: number) => {
        if (!canvasRef.current) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = imagesRef.current[index];
        if (img && img.complete) {
            // "Contain" scaling
            const canvasRatio = canvas.width / canvas.height;
            const imgRatio = img.width / img.height;
            let drawWidth = canvas.width;
            let drawHeight = canvas.height;
            let offsetX = 0;
            let offsetY = 0;

            if (canvasRatio > imgRatio) {
                // Canvas is wider than image, size by height
                drawHeight = canvas.height;
                drawWidth = img.width * (canvas.height / img.height);
                offsetX = (canvas.width - drawWidth) / 2;
            } else {
                // Canvas is narrower, size by width
                drawWidth = canvas.width;
                drawHeight = img.height * (canvas.width / img.width);
                offsetY = (canvas.height - drawHeight) / 2;
            }

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        } else if (img) {
            // Wait for load if not ready
            img.onload = () => {
                renderFrame(index);
            };
        }
    };

    const handleResize = () => {
        if (!canvasRef.current) return;
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        renderFrame(Math.round(scrollYProgress.get() * (TOTAL_FRAMES - 1)));
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // Initial setup

    const unsubscribe = scrollYProgress.on("change", (latest) => {
        const frameIndex = Math.min(
            TOTAL_FRAMES - 1,
            Math.max(0, Math.round(latest * (TOTAL_FRAMES - 1)))
        );
        requestAnimationFrame(() => renderFrame(frameIndex));
    });

    return () => {
        window.removeEventListener("resize", handleResize);
        unsubscribe();
    };
  }, [product, scrollYProgress]);

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-[#FAFAFA]">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center">
        {/* The canvas that renders the sequence */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-contain" />
        
        {/* Animated Gradient Overlay to ensure text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-[#FAFAFA]/80 pointer-events-none" />

        {/* Sync Text overlays using the exact same scrollYProgress */}
        <ProductTextOverlays product={product} scrollProgress={scrollYProgress} />
      </div>
    </div>
  );
}
