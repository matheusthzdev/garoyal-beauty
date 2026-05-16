import React from "react";
import { Product } from "@/data/products";
import { motion } from "framer-motion";

interface Props {
  product: Product;
}

export default function ProductDetails({ product }: Props) {
  return (
    <section className="bg-[#FAFAFA] py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
          
          <div className="flex flex-col justify-center">
            <motion.h3 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="text-3xl md:text-5xl font-light tracking-tight text-gray-900 mb-8"
            >
              {product.detailsSection.headline}
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl font-light text-gray-600 leading-relaxed mb-12"
            >
              {product.detailsSection.body}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 gap-8"
            >
              {product.stats.map((stat, idx) => (
                <div key={idx} className="border-l border-gray-300 pl-6">
                  <div className="text-2xl md:text-4xl font-light text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-xs tracking-widest uppercase text-gray-500 font-semibold">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="bg-white p-12 lg:p-16 flex flex-col justify-center items-center shadow-sm border border-gray-100"
          >
            <h4 className="text-2xl font-light text-gray-900 mb-6 text-center">{product.textureSection.headline}</h4>
            <p className="text-center text-gray-600 font-light leading-relaxed mb-10 max-w-sm">
              {product.textureSection.body}
            </p>
            <p className="text-center text-gray-600 font-light leading-relaxed max-w-sm">
              {product.experienceSection.headline}: {product.experienceSection.body}
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
