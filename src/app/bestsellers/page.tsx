'use client';
import { books } from "@/data/books";
import ProductCard from "@/components/ProductCard";
import { motion } from "framer-motion";

export default function BestsellersPage() {
  // Logic to filter bestsellers (e.g., first 4 books)
  const bestsellerList = books.slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 relative z-10">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-12"
      >
        <h2 className="text-amber-500 font-medium tracking-[.4em] uppercase text-sm mb-2">Editor's Choice</h2>
        <h1 className="font-playfair text-5xl font-bold text-white">Bestselling Titles</h1>
      </motion.div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {bestsellerList.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-20 p-12 rounded-3xl bg-amber-500/10 border border-amber-500/20 text-center">
        <h3 className="text-2xl font-playfair font-bold text-amber-400 mb-4">Limited Edition Hardcovers</h3>
        <p className="text-gray-300 max-w-xl mx-auto">
          Our bestsellers are now available in premium leather-bound editions. 
          Perfect for the serious collector.
        </p>
      </div>
    </div>
  );
}