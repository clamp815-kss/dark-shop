"use client";

import { Button } from "@/components/atoms/Button";
import { SearchBar } from "@/components/molecules/SearchBar";
import { useCartStore } from "@/infrastructure/store/cartStore";

export function Navigation() {
  const items = useCartStore((state) => state.items);
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-[var(--color-card)] border-b border-[var(--color-border)] backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl font-bold text-[var(--color-primary)]">
              Dark Shop
            </h1>

            <div className="hidden md:flex gap-6">
              <a href="/" className="text-[var(--color-foreground)] hover:text-[var(--color-primary)] transition-colors">
                Home
              </a>
              <a href="/products" className="text-[var(--color-foreground)] hover:text-[var(--color-primary)] transition-colors">
                Products
              </a>
              <a href="/about" className="text-[var(--color-foreground)] hover:text-[var(--color-primary)] transition-colors">
                About
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <SearchBar />

            <Button variant="outline" size="sm">
              Cart ({cartCount})
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
