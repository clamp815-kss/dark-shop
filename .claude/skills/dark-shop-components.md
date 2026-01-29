---
name: dark-shop-components
description: Dark Shop component guidelines. Use when creating or modifying UI components.
---

# Dark Shop Components

## Atomic Design Levels

### Atoms (Basic UI Elements)

**Purpose**: Smallest, reusable UI building blocks

**Location**: `components/atoms/`

**Examples**:

#### Button

```typescript
// components/atoms/Button.tsx
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
}

export function Button({ children, variant = "primary", ... }) {
  return <button className={...}>{children}</button>;
}
```

**Features**:
- Variants: primary, secondary, outline
- Sizes: sm, md, lg
- Full HTML button attributes support

#### Input

```typescript
// components/atoms/Input.tsx
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, ... }) {
  return (
    <div>
      {label && <label>{label}</label>}
      <input {...} />
      {error && <p className="error">{error}</p>}
    </div>
  );
}
```

**Features**:
- Optional label
- Error message display
- Full HTML input attributes

#### Badge

```typescript
// components/atoms/Badge.tsx
interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "accent" | "muted";
}

export function Badge({ children, variant = "default" }) {
  return <span className={...}>{children}</span>;
}
```

**Features**:
- Variants for different badge types
- Small, inline display

### Molecules (Component Combinations)

**Purpose**: Simple groups of atoms working together

**Location**: `components/molecules/`

**Examples**:

#### ProductCard

```typescript
// components/molecules/ProductCard.tsx
interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }) {
  return (
    <article>
      <img src={product.image} alt={product.name} />
      <Badge>{product.category}</Badge>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <span>${product.price}</span>
      <Button onClick={() => onAddToCart?.(product)}>
        Add to Cart
      </Button>
    </article>
  );
}
```

**Uses Atoms**:
- Badge for category
- Button for action

#### SearchBar

```typescript
// components/molecules/SearchBar.tsx
"use client";

interface SearchBarProps {
  onSearch?: (query: string) => void;
}

export function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  return (
    <form onSubmit={handleSubmit}>
      <Input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <Button type="submit">Search</Button>
    </form>
  );
}
```

**Uses Atoms**:
- Input for search field
- Button for submit

### Organisms (Complex UI Sections)

**Purpose**: Complex sections that form distinct parts of the interface

**Location**: `components/organisms/`

**Examples**:

#### Navigation

```typescript
// components/organisms/Navigation.tsx
"use client";

export function Navigation() {
  const items = useCartStore((state) => state.items);
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav>
      <h1>Dark Shop</h1>
      <div>
        <a href="/">Home</a>
        <a href="/products">Products</a>
      </div>
      <SearchBar />
      <Button>Cart ({cartCount})</Button>
    </nav>
  );
}
```

**Uses**:
- SearchBar molecule
- Button atoms
- Zustand store hook

#### Hero

```typescript
// components/organisms/Hero.tsx
export function Hero() {
  return (
    <section>
      <h2>Premium Shopping Experience</h2>
      <p>Discover curated products...</p>
      <div>
        <Button size="lg">Explore Collection</Button>
        <Button size="lg" variant="outline">Learn More</Button>
      </div>
    </section>
  );
}
```

**Uses**:
- Button atoms with different variants

#### ProductGrid

```typescript
// components/organisms/ProductGrid.tsx
"use client";

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }) {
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
```

**Uses**:
- ProductCard molecules
- Zustand store hook
- Responsive grid layout

## Component Guidelines

### TypeScript

```typescript
// ✅ Always define props interface
interface ComponentProps {
  title: string;
  onClick?: () => void;
}

// ✅ Use function components
export function Component({ title, onClick }: ComponentProps) {
  return <div onClick={onClick}>{title}</div>;
}
```

### Client Components

Use `"use client"` when:
- Using React hooks (useState, useEffect, etc.)
- Using browser APIs
- Using Zustand stores
- Handling events

```typescript
"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  // ...
}
```

### Styling

```typescript
// ✅ Use Tailwind CSS variables
className="bg-[var(--color-primary)] text-[var(--color-foreground)]"

// ✅ Responsive design
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"

// ✅ Hover effects
className="transition-transform hover:scale-105 hover:shadow-xl"

// ❌ Avoid hardcoded colors
className="bg-purple-600 text-white"
```

### Props

```typescript
// ✅ Destructure props
export function Button({ children, variant = "primary" }: ButtonProps) {
  // ...
}

// ✅ Use optional props
interface Props {
  required: string;
  optional?: number;
}

// ✅ Extend HTML attributes
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}
```

## Color System (OKLCH)

All colors defined in `app/globals.css`:

```css
@theme {
  --color-background: oklch(15% 0.01 240);
  --color-foreground: oklch(95% 0.01 240);
  --color-primary: oklch(70% 0.15 270);
  --color-accent: oklch(85% 0.2 320);
  /* ... */
}
```

**Usage**:

```typescript
className="bg-[var(--color-background)] text-[var(--color-foreground)]"
```

## Creating New Components

### 1. Choose Atomic Level

- **Atom**: Single-purpose UI element (button, input, icon)
- **Molecule**: Group of atoms (card, form field, search bar)
- **Organism**: Complex section (header, footer, product list)

### 2. Create File

```typescript
// components/atoms/Icon.tsx
interface IconProps {
  name: string;
  size?: "sm" | "md" | "lg";
}

export function Icon({ name, size = "md" }: IconProps) {
  const sizes = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8",
  };

  return <svg className={sizes[size]}>...</svg>;
}
```

### 3. Export and Use

```typescript
// In another component
import { Icon } from "@/components/atoms/Icon";

<Icon name="cart" size="md" />
```

## Best Practices

- Keep components small and focused
- Use TypeScript for all props
- Prefer composition over prop drilling
- Use Zustand for shared state
- Follow existing patterns in the codebase
