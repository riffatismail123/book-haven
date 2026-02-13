import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { CartProvider } from "@/context/CartContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Book Haven | Premium Collection",
  description: "A curated luxury bookstore by Riffat Ismail",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} bg-[#0a0a0a] text-white antialiased min-h-screen overflow-x-hidden`}>
        {/* The Provider must wrap everything that needs Cart access */}
        <CartProvider>
          {/* Persistent Background Layer */}
          <div className="fixed inset-0 z-0 pointer-events-none">
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-30 bg-[url('/walp.jpg')]"
             
            />
            {/* Standardized gradient for compatibility */}
            <div className="absolute inset-0 bg-linear-to-b from-black/90 via-black/50 to-black" />
          </div>
          
          <Navbar />
          
          {/* Main Content Area */}
          <main className="relative z-10 pt-20">
            {children}
          </main>
        </CartProvider>
      </body>
    </html>
  );
}