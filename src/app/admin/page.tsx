'use client';

import { useState } from "react";
import { books as initialBooks } from "@/data/books";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Plus, LogOut, Lock, Package } from "lucide-react";
import Image from "next/image";

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [inventory, setInventory] = useState(initialBooks);

  // Authentication Logic
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === "admin@bookhaven.com" && password === "riffat123") {
      setIsLoggedIn(true);
    } else {
      alert("Unauthorized Access. Please check your credentials.");
    }
  };

  // Delete Book Logic
  const deleteBook = (id: string | number) => {
    setInventory(prev => prev.filter(book => String(book.id) !== String(id)));
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 border border-white/10 p-10 rounded-3xl backdrop-blur-xl w-full max-w-md shadow-2xl"
        >
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-amber-500/10 rounded-full border border-amber-500/20 text-amber-500">
              <Lock size={32} />
            </div>
          </div>
          <h1 className="text-3xl font-playfair font-bold text-white text-center mb-2">Admin Portal</h1>
          <p className="text-gray-400 text-center text-sm mb-8 italic text-[10px] uppercase tracking-widest">by Riffat Ismail</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="email" 
              placeholder="Admin Email" 
              className="w-full bg-black/40 border border-white/10 p-4 rounded-xl text-white outline-none focus:border-amber-500 transition-all"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input 
              type="password" 
              placeholder="Password" 
              className="w-full bg-black/40 border border-white/10 p-4 rounded-xl text-white outline-none focus:border-amber-500 transition-all"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button className="w-full bg-amber-500 text-black py-4 rounded-xl font-bold hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/20 active:scale-95">
              Access Dashboard
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-12 px-6 relative z-10">
      <header className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <div>
          <h1 className="text-5xl font-playfair font-bold text-white mb-2">Inventory Management</h1>
          <p className="text-amber-500 font-medium tracking-widest text-xs uppercase">Riffat Ismail | Master Control</p>
        </div>
        
        <div className="flex gap-4">
          <button className="bg-white/5 border border-white/10 px-6 py-3 rounded-full flex items-center gap-2 hover:bg-white/10 transition">
            <Plus size={18} /> Add New Volume
          </button>
          <button 
            onClick={() => setIsLoggedIn(false)} 
            className="bg-red-500/10 text-red-400 border border-red-500/20 px-6 py-3 rounded-full flex items-center gap-2 hover:bg-red-500 hover:text-white transition"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </header>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md">
          <p className="text-gray-400 text-sm mb-1 uppercase tracking-tighter">Total Titles</p>
          <p className="text-3xl font-bold text-white">{inventory.length}</p>
        </div>
        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md">
          <p className="text-gray-400 text-sm mb-1 uppercase tracking-tighter">System Status</p>
          <p className="text-3xl font-bold text-green-400 flex items-center gap-2">Live <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" /></p>
        </div>
        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md">
          <p className="text-gray-400 text-sm mb-1 uppercase tracking-tighter">Admin Access</p>
          <p className="text-3xl font-bold text-amber-500">Active</p>
        </div>
      </div>

      {/* Inventory List */}
      <div className="grid grid-cols-1 gap-4">
        <AnimatePresence>
          {inventory.map((book) => (
            <motion.div 
              key={book.id}
              layout
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center justify-between group hover:border-amber-500/30 transition-all"
            >
              <div className="flex items-center gap-6">
                <div className="relative w-12 h-16 rounded overflow-hidden">
                  <Image src={book.image} alt={book.title} fill className="object-cover" />
                </div>
                <div>
                  <h3 className="text-white font-bold">{book.title}</h3>
                  <p className="text-gray-400 text-xs italic">{book.author}</p>
                </div>
              </div>

              <div className="flex items-center gap-8">
                <div className="text-right hidden sm:block">
                  <p className="text-amber-500 font-bold">${book.price}</p>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest">Price Point</p>
                </div>
                <button 
                  onClick={() => deleteBook(book.id)}
                  className="bg-red-500/10 text-red-500 p-3 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-lg"
                >
                  aria-label={`Delete ${book.title}`} // Added for A11y
                   title="Delete Book" // Added for browser tooltip
                  <Trash2 size={20} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}