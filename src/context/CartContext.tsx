'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product } from "@/types/product";

export type CartItemType = Product & { qty: number };

type CartContextType = {
  cart: CartItemType[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: any) => void;
  updateCartItem: (id: any, qty: number) => void;
  clearCart: () => void;
  total: number;
  totalItems: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItemType[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from Storage
  useEffect(() => {
    const savedCart = localStorage.getItem("book-haven-cart");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error("Cart hydration failed", error);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to Storage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("book-haven-cart", JSON.stringify(cart));
    }
  }, [cart, isLoaded]);

  const addToCart = (product: Product) => {
    console.log("🛒 Adding to cart:", product.title); // Debug Log
    setCart(prev => {
      // Use loose equality == or cast both to String to be safe
      const existing = prev.find(item => String(item.id) === String(product.id));
      
      if (existing) {
        return prev.map(item =>
          String(item.id) === String(product.id) ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id: any) => {
    setCart(prev => prev.filter(item => String(item.id) !== String(id)));
  };

  const updateCartItem = (id: any, qty: number) => {
    if (qty <= 0) return removeFromCart(id);
    setCart(prev =>
      prev.map(item => (String(item.id) === String(id) ? { ...item, qty } : item))
    );
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateCartItem, clearCart, total, totalItems }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};