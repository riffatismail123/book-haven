'use client';

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { motion } from "framer-motion";
import CartItem from "@/components/CartItem";

export default function CartPage() {
  const { cart, updateCartItem, removeFromCart, total, clearCart } = useCart();

  return (
    <div className="min-h-screen pt-24 px-4 sm:px-8 lg:px-16 relative z-10 max-w-5xl mx-auto">
      <header className="flex justify-between items-end mb-12">
        <div>
          <h1 className="text-5xl font-bold text-white font-playfair">Your Library</h1>
          <p className="text-gray-400 mt-2">Ready to shape your mind?</p>
        </div>
        {cart.length > 0 && (
          <button 
            onClick={clearCart}
            className="text-gray-500 hover:text-white text-sm uppercase tracking-widest transition"
          >
            Clear All
          </button>
        )}
      </header>

      {cart.length === 0 ? (
        <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/10">
          <p className="text-xl text-gray-300 mb-6">Your sanctuary is empty.</p>
          <Link href="/products" className="bg-amber-500 text-black px-8 py-3 rounded-full font-bold hover:bg-amber-400 transition">
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* List Section */}
          <div className="lg:col-span-2">
            {cart.map(item => (
              <CartItem 
                key={item.id} 
                item={item} 
                updateCartItem={updateCartItem}
                removeFromCart={removeFromCart}
              />
            ))}
          </div>

          {/* Summary Section */}
          <div className="lg:col-span-1">
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl sticky top-32 backdrop-blur-md">
              <h2 className="text-2xl font-bold mb-6 font-playfair">Summary</h2>
              <div className="flex justify-between mb-4 text-gray-300">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-8 text-gray-300 border-b border-white/10 pb-4">
                <span>Shipping</span>
                <span className="text-green-400">Free</span>
              </div>
              <div className="flex justify-between mb-8 text-2xl font-bold text-amber-400">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button className="w-full bg-amber-500  py-4 rounded-2xl font-bold text-lg hover:bg-amber-400 transition-all shadow-xl shadow-amber-500/10">
                Checkout Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}