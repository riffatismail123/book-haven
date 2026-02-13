'use client';

import { motion } from "framer-motion";
import Image from "next/image";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  if (!product) {
    return (
      <div className="h-112.5 w-full bg-white/5 rounded-2xl animate-pulse border border-white/10" />
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-md transition-all duration-300 hover:shadow-[0_0_30px_rgba(251,191,36,0.1)]"
    >
      <div className="relative h-80 w-full overflow-hidden">
        <Image 
          src={product.image || "/placeholder-book.jpg"} 
          alt={product.title} 
          fill 
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
      </div>

      <div className="p-6 flex flex-col gap-2">
        <p className="text-amber-500 text-xs font-bold uppercase tracking-widest">
          {product.genre || "Collection"}
        </p>
        <h3 className="text-xl font-bold text-white font-playfair truncate">
          {product.title}
        </h3>
        <p className="text-gray-400 text-sm italic">by {product.author}</p>
        
        <div className="mt-4 flex items-center justify-between">
          <p className="text-amber-400 font-bold text-2xl">${product.price}</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => addToCart(product)}
            className="bg-amber-500 text-black px-6 py-2 rounded-xl font-bold text-sm shadow-lg hover:bg-amber-400 transition-colors"
          >
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}