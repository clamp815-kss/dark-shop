# Dark Shop 🛍️

A sophisticated dark-themed e-commerce platform built with Next.js 15, TypeScript, and Tailwind CSS v4.

## ✨ Features

- 🎨 **Premium Dark Design** - Elegant OKLCH color system
- ⚡ **Next.js 15** - Latest features with Turbopack
- 🎯 **TypeScript** - Full type safety
- 🎨 **Tailwind CSS v4** - CSS-first configuration with OKLCH colors
- 🧩 **Atomic Design** - Well-organized component structure
- 🏗️ **Clean Architecture** - Separation of concerns (Domain, Application, Infrastructure)
- 🛒 **Zustand** - Lightweight state management for cart
- 📱 **Responsive** - Mobile-first design

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- pnpm (or npm/yarn)

### Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

## 📁 Project Structure

```
dark-shop/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles with Tailwind v4
├── components/             # Atomic Design components
│   ├── atoms/              # Basic UI elements (Button, Input, Badge)
│   ├── molecules/          # Component combinations (ProductCard, SearchBar)
│   └── organisms/          # Complex sections (Navigation, Hero, ProductGrid)
├── domain/                 # Business logic layer
│   └── entities/           # Core entities (Product, CartItem)
├── infrastructure/         # External integrations
│   └── store/              # Zustand store (cartStore)
├── mocks/                  # Mock data for development
│   └── products.ts         # Product mock data
└── README.md
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4 (CSS-first with OKLCH colors)
- **State Management**: Zustand 5
- **Font**: Geist Sans & Geist Mono

## 🎨 Design System

The project uses a sophisticated dark theme with OKLCH color space for better color accuracy:

- **Background**: Deep dark blue-gray
- **Primary**: Purple accent
- **Accent**: Pink highlights
- **Cards**: Slightly lighter dark panels

## 📝 Available Scripts

- `pnpm dev` - Start development server with Turbopack
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm typecheck` - Run TypeScript type checking

## 🌟 Key Features Implemented

- ✅ Product listing with grid layout
- ✅ Shopping cart with Zustand
- ✅ Product search functionality
- ✅ Featured products section
- ✅ Responsive navigation
- ✅ Hero section with gradient design
- ✅ Clean architecture layers

## 🔜 Future Enhancements

- [ ] Product detail pages
- [ ] Checkout flow
- [ ] User authentication
- [ ] Order history
- [ ] Product filtering and sorting
- [ ] Wishlist functionality
- [ ] Payment integration

## 📄 License

MIT

---

Built with ❤️ using Claude Code
