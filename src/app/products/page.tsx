import { books } from "@/data/books";
import ProductCard from "@/components/ProductCard";

export default function ProductsPage() {
  return (
    <div className="max-w-7xl mx-auto py-12 px-4 relative z-10">
      <h1 className="text-4xl font-bold mb-10 font-playfair border-l-4 border-amber-500 pl-4 text-white">
        Our Collection
      </h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {books.map((item) => (
          // Changed 'book' to 'product' to match ProductCard props
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}