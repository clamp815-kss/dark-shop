---
name: dark-shop-architecture
description: Dark Shop architecture and project structure. Use when discussing architecture, folder structure, or adding new features.
---

# Dark Shop Architecture

## Overview

Dark Shop follows a **Clean Architecture** pattern combined with **Atomic Design** for components.

## Project Structure

```
dark-shop/
├── app/                    # Next.js App Router (Presentation Layer)
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Home page
│   └── globals.css         # Tailwind v4 + OKLCH colors
│
├── components/             # Atomic Design (Presentation Layer)
│   ├── atoms/              # Basic UI elements
│   │   ├── Button.tsx      # Reusable button with variants
│   │   ├── Input.tsx       # Form input with label/error
│   │   └── Badge.tsx       # Status badges
│   │
│   ├── molecules/          # Component combinations
│   │   ├── ProductCard.tsx # Product display card
│   │   └── SearchBar.tsx   # Search input + button
│   │
│   └── organisms/          # Complex UI sections
│       ├── Navigation.tsx  # Site navigation with cart
│       ├── Hero.tsx        # Landing hero section
│       └── ProductGrid.tsx # Product listing grid
│
├── domain/                 # Business Logic Layer
│   └── entities/
│       ├── Product.ts      # Product entity definition
│       └── CartItem.ts     # Cart item entity
│
├── infrastructure/         # External Services Layer
│   └── store/
│       └── cartStore.ts    # Zustand cart state management
│
└── mocks/                  # Development Data
    └── products.ts         # Mock product data
```

## Architecture Layers

### 1. Presentation Layer (app/ + components/)

**Responsibility**: UI rendering and user interaction

- Next.js App Router pages
- Atomic Design components
- Tailwind CSS v4 styling with OKLCH colors

### 2. Business Logic Layer (domain/)

**Responsibility**: Core business entities and rules

- Entity definitions (Product, CartItem)
- Business validation
- Domain types

### 3. Infrastructure Layer (infrastructure/)

**Responsibility**: External services and state management

- Zustand stores
- API clients (future)
- Database connections (future)

## Design Patterns

### Atomic Design

| Level | Purpose | Examples in Project |
|-------|---------|---------------------|
| **Atoms** | Smallest UI elements | Button, Input, Badge |
| **Molecules** | Simple component groups | ProductCard, SearchBar |
| **Organisms** | Complex sections | Navigation, Hero, ProductGrid |

### Clean Architecture

```
┌─────────────────────────────────────────┐
│         Presentation Layer              │
│    (app/ + components/)                 │
│  - Next.js pages                        │
│  - React components                     │
│  - Tailwind styling                     │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│         Business Logic Layer            │
│           (domain/)                     │
│  - Entities (Product, CartItem)         │
│  - Business rules                       │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│        Infrastructure Layer             │
│        (infrastructure/)                │
│  - State management (Zustand)           │
│  - External APIs (future)               │
└─────────────────────────────────────────┘
```

## Dependency Rules

1. **Presentation** can depend on **Business Logic** and **Infrastructure**
2. **Business Logic** should be independent (no framework dependencies)
3. **Infrastructure** can depend on **Business Logic**

## Adding New Features

### Adding a New Component

1. Determine atomic level (atom, molecule, organism)
2. Create in appropriate `components/` subfolder
3. Define TypeScript props interface
4. Use Tailwind CSS variables
5. Export from component file

### Adding a New Entity

1. Create in `domain/entities/`
2. Define TypeScript type
3. Add validation if needed

### Adding New State

1. Create store in `infrastructure/store/`
2. Use Zustand pattern
3. Type the store interface
4. Export hook for components

## Key Files

| File | Purpose |
|------|---------|
| `app/globals.css` | Tailwind v4 config + OKLCH theme |
| `app/layout.tsx` | Root layout + fonts |
| `infrastructure/store/cartStore.ts` | Shopping cart state |
| `mocks/products.ts` | Development product data |
| `CLAUDE.md` | Development guidelines |

## Technology Stack

- **Framework**: Next.js 15 (App Router + Turbopack)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4 (OKLCH colors)
- **State**: Zustand 5
- **UI**: React 19

## Future Enhancements

- Product detail pages
- Checkout flow
- User authentication
- Order history
- Payment integration
