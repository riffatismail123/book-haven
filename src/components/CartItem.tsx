'use client';

import { CartItemType } from "@/context/CartContext";
import Image from "next/image";
import { motion } from "framer-motion";
import { Trash2, Plus, Minus } from "lucide-react";

interface CartItemProps {
  item: CartItemType;
  updateCartItem: (id: number, qty: number) => void;
  removeFromCart: (id: number) => void;
}

export default function CartItem({
  item,
  updateCartItem,
  removeFromCart,
}: CartItemProps) {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex items-center justify-between bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-md mb-4 group"
    >
      <div className="flex items-center gap-6">
        <div className="relative w-20 h-28 shrink-0">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover rounded-lg shadow-lg"
          />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white font-playfair">{item.title}</h3>
          <p className="text-gray-400 text-sm mb-2">{item.author}</p>
          <p className="text-amber-400 font-bold">${item.price}</p>
        </div>
      </div>

      <div className="flex flex-col items-end gap-4">
        <div className="flex items-center bg-black/40 rounded-lg border border-white/10 p-1">
          <button
            onClick={() => updateCartItem(item.id, item.qty - 1)}
            className="text-slate-400 p-1 hover:text-amber-400 transition"
          >
                aria-label="Decrease quantity" // Added
                 title="Decrease quantity" // Added
            <Minus size={16} />
          </button>
          <span className="px-4 font-bold text-sm w-8 text-center">{item.qty}</span>
          <button
            onClick={() => updateCartItem(item.id, item.qty + 1)}
            className="p-1 hover:text-amber-400 transition"
            aria-label="Increase quantity" // Added
             title="Increase quantity" // Added
          >
            <Plus size={16} />
          </button>
        </div>

        <button
          onClick={() => removeFromCart(item.id)}
          className="text-gray-500 hover:text-red-500 transition-colors flex items-center gap-1 text-xs uppercase tracking-widest font-bold"
        >
          <Trash2 size={14} /> Remove
        </button>
      </div>
    </motion.div>
  );
}