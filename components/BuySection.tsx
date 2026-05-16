import React from "react";
import { Product } from "@/data/products";
import { motion } from "framer-motion";

interface Props {
  product: Product;
}

export default function BuySection({ product }: Props) {
  return (
    <section className="bg-white pt-20 pb-32 px-6 md:px-12 border-t border-gray-100">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        
        <div className="flex-1 text-center md:text-left">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-light tracking-tight text-gray-900 mb-4"
          >
            {product.name}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl font-light text-gray-500 mb-6"
          >
            {product.price} <span className="text-sm ml-2 text-gray-400">| {product.buyNowSection.ml}</span>
          </motion.p>
          
          <motion.ul 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-3 mb-8 flex flex-col items-center md:items-start"
          >
            {product.buyNowSection.benefits.map((benefit, idx) => (
              <li key={idx} className="flex items-center text-sm font-light text-gray-600">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400 mr-3"></span>
                {benefit}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="w-full md:w-auto flex flex-col gap-4"
        >
          <button className="bg-gray-900 text-white hover:bg-black transition-colors px-12 py-5 uppercase tracking-widest text-sm font-medium w-full">
            Add to Bag
          </button>
          <p className="text-xs text-center text-gray-400 font-light tracking-wide">
            Consulte o frete estimado no carrinho.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
