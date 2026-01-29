import { Button } from "@/components/atoms/Button";
import { Badge } from "@/components/atoms/Badge";
import type { Product } from "@/domain/entities/Product";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <article className="bg-[var(--color-card)] rounded-lg overflow-hidden transition-transform hover:scale-105 hover:shadow-xl border border-[var(--color-border)]">
      <div className="relative h-64 bg-[var(--color-muted)]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {product.featured && (
          <div className="absolute top-2 right-2">
            <Badge variant="accent">Featured</Badge>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="mb-2">
          <Badge variant="muted">{product.category}</Badge>
        </div>

        <h3 className="text-xl font-semibold mb-2 text-[var(--color-foreground)]">
          {product.name}
        </h3>

        <p className="text-[var(--color-muted-foreground)] mb-4 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-[var(--color-primary)]">
            ${product.price.toFixed(2)}
          </span>

          <Button
            size="sm"
            onClick={() => onAddToCart?.(product)}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </article>
  );
}
