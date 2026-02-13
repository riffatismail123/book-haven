// src/types/product.ts
export interface Product {
  id: number;      // Standardized to number
  title: string;
  author: string;
  price: number;
  image: string;
  genre?: string;
}