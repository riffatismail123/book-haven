'use client';
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, UserSearch } from "lucide-react"; // Added UserSearch for admin icon
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between bg-black/40 backdrop-blur-xl border border-white/10 px-8 py-3 rounded-2xl shadow-2xl">
        
        {/* Brand Section with Rotating Logo & Riffat Ismail */}
        <Link href="/" className="flex items-center gap-4 group">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
            className="relative w-10 h-10 md:w-12 md:h-12"
          >
            <Image src="/logo.jpg" alt="Book Haven Logo" fill className="object-contain rounded-full " />
          </motion.div>
          
          <div className="flex flex-col">
            <span className="font-playfair text-lg md:text-xl font-bold tracking-tight text-amber-400 leading-none">
              BOOK HAVEN
            </span>
            <span className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-gray-400 mt-1">
              by Riffat Ismail
            </span>
          </div>
        </Link>

        {/* Aligned Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-gray-300">
          <Link href="/" className="hover:text-amber-400 transition-colors">Home</Link>
          <Link href="/products" className="hover:text-amber-400 transition-colors">Collection</Link>
          <Link href="/bestsellers" className="hover:text-amber-400 transition-colors">Bestsellers</Link>
          {/* New Admin Link */}
          <Link href="/admin" className="flex items-center gap-1 text-amber-500/80 hover:text-amber-400 transition-colors border-l border-white/10 pl-8">
            <UserSearch size={16} />
            <span>Admin</span>
          </Link>
        </div>

        {/* Right Side Icons */}
        <div className="flex items-center gap-4">
          <Link href="/cart" className="relative p-2 hover:bg-white/10 rounded-full transition" aria-label="View Cart">
            <ShoppingBag size={22} className="text-amber-400" />
            {totalItems > 0 && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-0 right-0 bg-white text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full"
              >
                {totalItems}
              </motion.span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}