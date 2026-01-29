import { Hero } from "@/components/organisms/Hero";
import { ProductGrid } from "@/components/organisms/ProductGrid";
import { Navigation } from "@/components/organisms/Navigation";
import { products } from "@/mocks/products";

export default function Home() {
  const featuredProducts = products.filter(p => p.featured);

  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <main className="container mx-auto px-4 py-12">
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Featured Products</h2>
          <ProductGrid products={featuredProducts} />
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-8">All Products</h2>
          <ProductGrid products={products} />
        </section>
      </main>
    </div>
  );
}
