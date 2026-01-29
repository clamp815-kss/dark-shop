# Dark Shop - Development Guide

This file provides guidance to Claude Code when working with this e-commerce project.

## Project Overview

A sophisticated dark-themed e-commerce platform built with modern web technologies.

**Tech Stack:**
- Next.js 15 (App Router with Turbopack)
- TypeScript 5
- Tailwind CSS v4 (OKLCH color system)
- Zustand 5 (State management)
- React 19

## Package Management

**Always use `pnpm`** for all package operations:

```bash
pnpm install          # Install dependencies
pnpm add <package>    # Add package
pnpm remove <package> # Remove package
```

## Development Workflow

### 1. Development Server

```bash
pnpm dev              # Start dev server with Turbopack
```

Open http://localhost:3000

### 2. Code Quality Checks (Before Committing)

Run in this order:

```bash
pnpm typecheck        # Type checking
pnpm lint             # ESLint
pnpm build            # Production build
```

### 3. Git Workflow

```bash
git add .
git commit -m "feat: your message"
git push
```

## Architecture

### Clean Architecture Layers

```
app/                    # Next.js App Router (Presentation)
├── layout.tsx          # Root layout
├── page.tsx            # Home page
└── globals.css         # Tailwind v4 styles

components/             # Atomic Design (Presentation)
├── atoms/              # Basic UI elements (Button, Input, Badge)
├── molecules/          # Component combinations (ProductCard, SearchBar)
└── organisms/          # Complex sections (Navigation, Hero, ProductGrid)

domain/                 # Business Logic Layer
└── entities/           # Core entities (Product, CartItem)

infrastructure/         # External Layer
└── store/              # Zustand state management (cartStore)

mocks/                  # Development Data
└── products.ts         # Mock product data
```

### Atomic Design Pattern

| Level | Purpose | Examples |
|-------|---------|----------|
| Atoms | Basic UI building blocks | Button, Input, Badge |
| Molecules | Simple component groups | ProductCard, SearchBar |
| Organisms | Complex UI sections | Navigation, Hero, ProductGrid |
| Templates | Page layouts | (Future) |
| Pages | Final pages | app/page.tsx |

## Coding Conventions

### TypeScript

**Prefer `type` over `interface`:**

```typescript
// ✅ Good
type Product = {
  id: string;
  name: string;
};

// ❌ Avoid
interface Product {
  id: string;
  name: string;
}
```

**NEVER use `enum`** - Use string literal unions instead:

```typescript
// ✅ Good
type Status = "pending" | "completed" | "failed";

// ❌ NEVER do this
enum Status {
  Pending = "pending",
  Completed = "completed",
  Failed = "failed",
}
```

### React Components

**Use functional components with TypeScript:**

```typescript
interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
}

export function Button({ children, variant = "primary" }: ButtonProps) {
  return <button>{children}</button>;
}
```

**Client Components:**

Always use `"use client"` directive when using hooks:

```typescript
"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  // ...
}
```

### Styling with Tailwind v4

**Use CSS variables from globals.css:**

```typescript
// ✅ Good - Use CSS variables
className="bg-[var(--color-primary)] text-[var(--color-foreground)]"

// ❌ Avoid hardcoded colors
className="bg-purple-600 text-white"
```

**OKLCH Color System:**

All colors are defined in `app/globals.css` using OKLCH for better color accuracy.

### State Management (Zustand)

**Store pattern:**

```typescript
import { create } from "zustand";

interface Store {
  items: Item[];
  addItem: (item: Item) => void;
}

export const useStore = create<Store>((set) => ({
  items: [],
  addItem: (item) => set((state) => ({ items: [...state.items, item] })),
}));
```

## File Naming

| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `ProductCard.tsx` |
| Utilities | camelCase | `formatPrice.ts` |
| Types | PascalCase | `Product.ts` |
| Stores | camelCase with "Store" | `cartStore.ts` |

## Import Order

```typescript
// 1. External libraries
import { create } from "zustand";

// 2. Internal absolute imports (@/...)
import { Button } from "@/components/atoms/Button";
import type { Product } from "@/domain/entities/Product";

// 3. Relative imports
import { formatPrice } from "./utils";

// 4. Styles
import "./styles.css";
```

## Forbidden Practices

### ❌ NEVER Do This

```typescript
// ❌ console.log (use proper logging in production)
console.log("Debug info");

// ❌ any type
const data: any = fetchData();

// ❌ Non-null assertion without validation
const user = users.find(u => u.id === id)!;

// ❌ Ignoring TypeScript errors
// @ts-ignore
someFunction();

// ❌ Hardcoded environment variables
const apiUrl = "http://localhost:3000";
```

### ✅ Do This Instead

```typescript
// ✅ Remove debug logs or use logger
// logger.debug("Debug info");

// ✅ Proper typing
const data: ResponseData = await fetchData();

// ✅ Proper null handling
const user = users.find(u => u.id === id);
if (!user) throw new Error("User not found");

// ✅ Fix the error properly
someFunction();

// ✅ Use environment variables
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
```

## Adding New Features

### Adding a New Component

1. Determine the atomic level (atom, molecule, organism)
2. Create the component file in the appropriate folder
3. Export from the component file
4. Add proper TypeScript types

Example:

```typescript
// components/atoms/Card.tsx
interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`bg-[var(--color-card)] rounded-lg p-4 ${className}`}>
      {children}
    </div>
  );
}
```

### Adding a New Page

1. Create a folder in `app/` directory
2. Add `page.tsx` for the route
3. Optionally add `layout.tsx` for nested layouts

Example:

```typescript
// app/products/page.tsx
import { ProductGrid } from "@/components/organisms/ProductGrid";

export default function ProductsPage() {
  return (
    <main>
      <h1>All Products</h1>
      <ProductGrid products={products} />
    </main>
  );
}
```

### Adding New State

1. Create or update Zustand store in `infrastructure/store/`
2. Define TypeScript interface for the store
3. Use in components with the hook

## Testing (Future)

When adding tests:
- Unit tests for utilities and hooks
- Component tests with React Testing Library
- E2E tests with Playwright

## Performance

- Use Next.js Image component for images
- Lazy load components when appropriate
- Optimize bundle size with dynamic imports

## Security

- Never commit `.env` files
- Use environment variables for sensitive data
- Validate all user inputs
- Sanitize data before rendering

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [Zustand Docs](https://docs.pmnd.rs/zustand)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

Built with ❤️ using Claude Code
