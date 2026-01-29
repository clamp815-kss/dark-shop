import { Button } from "@/components/atoms/Button";

export function Hero() {
  return (
    <section className="relative h-[500px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[var(--color-background)] via-[var(--color-card)] to-[var(--color-background)]">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] bg-clip-text text-transparent">
          Premium Shopping Experience
        </h2>

        <p className="text-xl text-[var(--color-muted-foreground)] mb-8 max-w-2xl mx-auto">
          Discover curated products designed for those who appreciate quality and sophistication.
        </p>

        <div className="flex gap-4 justify-center">
          <Button size="lg">
            Explore Collection
          </Button>
          <Button size="lg" variant="outline">
            Learn More
          </Button>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-background)] to-transparent" />
    </section>
  );
}
