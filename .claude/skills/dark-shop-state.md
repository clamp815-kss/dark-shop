---
name: dark-shop-state
description: Dark Shop state management with Zustand. Use when working with global state, cart functionality, or data persistence.
---

# Dark Shop State Management

## Overview

Dark Shop uses **Zustand** for lightweight, type-safe global state management.

## Current Stores

### Cart Store

**Location**: `infrastructure/store/cartStore.ts`

**Purpose**: Manage shopping cart state across the application

```typescript
import { create } from "zustand";
import type { Product } from "@/domain/entities/Product";
import type { CartItem } from "@/domain/entities/CartItem";

interface CartStore {
  items: CartItem[];
  addItem: (product: Product, quantity: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],

  addItem: (product, quantity) => {
    set((state) => {
      const existingItem = state.items.find(
        (item) => item.product.id === product.id
      );

      if (existingItem) {
        return {
          items: state.items.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          ),
        };
      }

      return {
        items: [...state.items, { product, quantity }],
      };
    });
  },

  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter((item) => item.product.id !== productId),
    }));
  },

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(productId);
      return;
    }

    set((state) => ({
      items: state.items.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      ),
    }));
  },

  clearCart: () => {
    set({ items: [] });
  },

  getTotalPrice: () => {
    return get().items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  },
}));
```

## Usage in Components

### Reading State

```typescript
"use client";

import { useCartStore } from "@/infrastructure/store/cartStore";

export function CartButton() {
  // Select specific state
  const items = useCartStore((state) => state.items);

  // Compute derived state
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return <button>Cart ({cartCount})</button>;
}
```

### Updating State

```typescript
"use client";

import { useCartStore } from "@/infrastructure/store/cartStore";

export function ProductCard({ product }) {
  // Get action from store
  const addItem = useCartStore((state) => state.addItem);

  return (
    <button onClick={() => addItem(product, 1)}>
      Add to Cart
    </button>
  );
}
```

### Multiple Actions

```typescript
"use client";

import { useCartStore } from "@/infrastructure/store/cartStore";

export function CartPage() {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);

  return (
    <div>
      {items.map((item) => (
        <div key={item.product.id}>
          <h3>{item.product.name}</h3>
          <input
            type="number"
            value={item.quantity}
            onChange={(e) => updateQuantity(item.product.id, Number(e.target.value))}
          />
          <button onClick={() => removeItem(item.product.id)}>Remove</button>
        </div>
      ))}
      <p>Total: ${getTotalPrice().toFixed(2)}</p>
    </div>
  );
}
```

## Zustand Patterns

### 1. Create Store

```typescript
import { create } from "zustand";

interface Store {
  data: Data[];
  loading: boolean;
  fetchData: () => Promise<void>;
}

export const useStore = create<Store>((set, get) => ({
  data: [],
  loading: false,

  fetchData: async () => {
    set({ loading: true });
    const data = await api.fetch();
    set({ data, loading: false });
  },
}));
```

### 2. Select State

```typescript
// ✅ Select only what you need
const items = useStore((state) => state.items);

// ❌ Don't select entire store
const store = useStore();
```

### 3. Immutable Updates

```typescript
// ✅ Immutable update
set((state) => ({
  items: [...state.items, newItem],
}));

// ❌ Mutable update
set((state) => {
  state.items.push(newItem); // Don't do this!
  return state;
});
```

### 4. Get Current State

```typescript
// Inside action
removeItem: (id) => {
  const currentItems = get().items;
  set({ items: currentItems.filter(item => item.id !== id) });
}
```

## Creating New Stores

### 1. Define Interface

```typescript
interface UserStore {
  user: User | null;
  isAuthenticated: boolean;
  login: (credentials: Credentials) => Promise<void>;
  logout: () => void;
}
```

### 2. Create Store

```typescript
export const useUserStore = create<UserStore>((set) => ({
  user: null,
  isAuthenticated: false,

  login: async (credentials) => {
    const user = await api.login(credentials);
    set({ user, isAuthenticated: true });
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
  },
}));
```

### 3. Use in Component

```typescript
"use client";

import { useUserStore } from "@/infrastructure/store/userStore";

export function LoginButton() {
  const login = useUserStore((state) => state.login);
  const isAuthenticated = useUserStore((state) => state.isAuthenticated);

  if (isAuthenticated) return <LogoutButton />;

  return <button onClick={() => login(...)}>Login</button>;
}
```

## Persistence (Future)

Add localStorage persistence:

```typescript
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      // ... actions
    }),
    {
      name: "dark-shop-cart",
    }
  )
);
```

## DevTools (Development)

Add Redux DevTools integration:

```typescript
import { create } from "zustand";
import { devtools } from "zustand/middleware";

export const useCartStore = create<CartStore>()(
  devtools(
    (set, get) => ({
      items: [],
      // ... actions
    }),
    {
      name: "CartStore",
    }
  )
);
```

## Best Practices

### ✅ Do This

```typescript
// Granular selectors
const itemCount = useCartStore((state) =>
  state.items.reduce((sum, item) => sum + item.quantity, 0)
);

// Type safety
interface Store {
  count: number;
  increment: () => void;
}

// Immutable updates
set((state) => ({ items: [...state.items, newItem] }));
```

### ❌ Avoid This

```typescript
// Selecting entire store
const store = useCartStore();

// Missing types
export const useStore = create((set) => ({ ... }));

// Mutable updates
set((state) => {
  state.items.push(newItem);
  return state;
});
```

## Performance Optimization

### Memoized Selectors

```typescript
import { useMemo } from "react";

const cartTotal = useCartStore((state) =>
  state.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
);

// Or use selector callback
const cartTotal = useCartStore(
  (state) => state.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
  (a, b) => a === b // equality function
);
```

## Testing Stores

```typescript
import { renderHook, act } from "@testing-library/react";
import { useCartStore } from "./cartStore";

describe("cartStore", () => {
  it("adds item to cart", () => {
    const { result } = renderHook(() => useCartStore());

    act(() => {
      result.current.addItem(mockProduct, 1);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].product).toEqual(mockProduct);
  });
});
```
