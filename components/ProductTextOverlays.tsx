"use client";
import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";
import { Product } from "@/data/products";

interface Props {
  product: Product;
  scrollProgress: MotionValue<number>;
}

export default function ProductTextOverlays({ product, scrollProgress }: Props) {
  // Define animation steps
  // 0 to 0.2: Section 1
  // 0.25 to 0.45: Section 2
  // 0.5 to 0.7: Section 3
  // 0.75 to 0.95: Section 4

  const s1Opacity = useTransform(scrollProgress, [0, 0.05, 0.15, 0.2], [0, 1, 1, 0]);
  const s1Y = useTransform(scrollProgress, [0, 0.05, 0.15, 0.2], [50, 0, 0, -50]);

  const s2Opacity = useTransform(scrollProgress, [0.25, 0.3, 0.4, 0.45], [0, 1, 1, 0]);
  const s2Y = useTransform(scrollProgress, [0.25, 0.3, 0.4, 0.45], [50, 0, 0, -50]);

  const s3Opacity = useTransform(scrollProgress, [0.5, 0.55, 0.65, 0.7], [0, 1, 1, 0]);
  const s3Y = useTransform(scrollProgress, [0.5, 0.55, 0.65, 0.7], [50, 0, 0, -50]);

  const s4Opacity = useTransform(scrollProgress, [0.75, 0.8, 0.9, 0.95], [0, 1, 1, 0]);
  const s4Y = useTransform(scrollProgress, [0.75, 0.8, 0.9, 0.95], [50, 0, 0, -50]);

  const renderText = (
    title: string,
    subtitle: string,
    opacity: MotionValue<number>,
    y: MotionValue<number>,
    align: "left" | "right" | "center" = "center"
  ) => {
    let alignmentClasses = "items-center text-center";
    if (align === "left") alignmentClasses = "items-start text-left left-12 md:left-24";
    if (align === "right") alignmentClasses = "items-end text-right right-12 md:right-24";
    if (align === "center") alignmentClasses = "items-center text-center left-1/2 -translate-x-1/2";

    return (
      <motion.div
        style={{ opacity, y }}
        className={`absolute top-1/2 -translate-y-1/2 flex flex-col gap-4 w-[90%] md:w-[600px] ${alignmentClasses}`}
      >
        <h2 className="text-4xl md:text-6xl font-light tracking-tight text-gray-900 drop-shadow-sm">
          {title}
        </h2>
        <p className="text-lg md:text-xl font-light text-gray-600 drop-shadow-sm max-w-md">
          {subtitle}
        </p>
      </motion.div>
    );
  };

  return (
    <div className="absolute inset-0 pointer-events-none">
      {renderText(product.section1.title, product.section1.subtitle, s1Opacity, s1Y, "center")}
      {renderText(product.section2.title, product.section2.subtitle, s2Opacity, s2Y, "left")}
      {renderText(product.section3.title, product.section3.subtitle, s3Opacity, s3Y, "right")}
      {renderText(product.section4.title, product.section4.subtitle, s4Opacity, s4Y, "center")}
    </div>
  );
}
