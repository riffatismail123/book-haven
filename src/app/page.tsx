'use client';
import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  return (
    <section className="min-h-[90vh] flex flex-col items-center justify-center text-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl"
      >
        <h2 className="text-amber-400 font-medium tracking-[0.3em] uppercase mb-4 text-sm">Elevate Your Library</h2>
        <h1 className="font-playfair text-6xl md:text-8xl font-bold mb-8 leading-tight">
          Where <span className="italic text-transparent bg-clip-text bg-linear-to-r from-amber-200 to-amber-500">Books</span> Shape Minds
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed">
          Step into a curated sanctuary of literature. From timeless classics to modern masterpieces, find the volumes that define your journey.
        </p>
        
        <div className="flex flex-wrap justify-center gap-6">
          <Link href="/products" className="bg-amber-500 hover:bg-amber-400 text-black px-10 py-4 rounded-full font-bold transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(245,158,11,0.3)]">
            Browse Collection
          </Link>
          {/* Replaced 'Our Story' with 'Bestsellers' */}
          <Link href="/bestsellers" className="bg-slate-300 border border-white/30 hover:bg-white/30 backdrop-blur-md px-10 py-4 rounded-full font-bold transition-all">
            Bestsellers
          </Link>
        </div>
      </motion.div>
    </section>
  );
}