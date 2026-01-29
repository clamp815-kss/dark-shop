"use client";

import { ProductCard } from "@/components/molecules/ProductCard";
import { useCartStore } from "@/infrastructure/store/cartStore";
import type { Product } from "@/domain/entities/Product";

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={(product) => addItem(product, 1)}
        />
      ))}
    </div>
  );
}
