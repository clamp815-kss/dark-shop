---
name: dark-shop-styling
description: Dark Shop styling with Tailwind CSS v4 and OKLCH colors. Use when working with styles, themes, or visual design.
---

# Dark Shop Styling

## Overview

Dark Shop uses **Tailwind CSS v4** with **OKLCH color space** for precise, accessible color management.

## Color System

### OKLCH Color Space

**Location**: `app/globals.css`

OKLCH provides:
- Better perceptual uniformity
- Wider color gamut
- More accurate color manipulation

### Theme Colors

```css
@theme {
  /* Dark theme colors using OKLCH */
  --color-background: oklch(15% 0.01 240);     /* Deep dark blue-gray */
  --color-foreground: oklch(95% 0.01 240);     /* Off-white */

  --color-card: oklch(18% 0.01 240);           /* Slightly lighter than background */
  --color-card-foreground: oklch(95% 0.01 240);

  --color-primary: oklch(70% 0.15 270);        /* Purple accent */
  --color-primary-foreground: oklch(15% 0.01 240);

  --color-secondary: oklch(25% 0.02 240);
  --color-secondary-foreground: oklch(95% 0.01 240);

  --color-muted: oklch(25% 0.02 240);
  --color-muted-foreground: oklch(60% 0.01 240);

  --color-accent: oklch(85% 0.2 320);          /* Pink highlight */
  --color-accent-foreground: oklch(15% 0.01 240);

  --color-destructive: oklch(60% 0.22 25);     /* Red for errors */
  --color-destructive-foreground: oklch(98% 0 0);

  --color-border: oklch(25% 0.02 240);
  --color-input: oklch(25% 0.02 240);
  --color-ring: oklch(70% 0.15 270);

  /* Radius values */
  --radius-lg: 0.5rem;
  --radius-md: 0.375rem;
  --radius-sm: 0.25rem;
}
```

### OKLCH Format

```
oklch(L% C H)

L: Lightness (0-100%)
C: Chroma (color intensity, 0-0.4)
H: Hue (0-360 degrees)
```

## Using Colors

### In Components

```typescript
// ✅ Use CSS variables
className="bg-[var(--color-background)] text-[var(--color-foreground)]"

// ✅ For borders
className="border border-[var(--color-border)]"

// ✅ For accent colors
className="bg-[var(--color-primary)] text-[var(--color-primary-foreground)]"

// ❌ Don't use hardcoded Tailwind colors
className="bg-gray-900 text-white"

// ❌ Don't use hex colors
className="bg-[#1a1a2e] text-[#f5f5f5]"
```

### Color Usage Guide

| Purpose | Variable | Example |
|---------|----------|---------|
| Page background | `--color-background` | Main background |
| Text | `--color-foreground` | Body text |
| Cards/Panels | `--color-card` | Product cards |
| Primary actions | `--color-primary` | Buy buttons |
| Accents | `--color-accent` | Featured badges |
| Borders | `--color-border` | Card borders |
| Errors | `--color-destructive` | Error messages |
| Muted text | `--color-muted-foreground` | Descriptions |

## Tailwind CSS v4

### CSS-First Configuration

No `tailwind.config.js` file! All configuration in CSS:

```css
@import "tailwindcss";

@theme {
  /* Custom theme here */
}
```

### Responsive Design

```typescript
// Mobile-first approach
className="
  grid
  grid-cols-1        /* Mobile: 1 column */
  md:grid-cols-2     /* Tablet: 2 columns */
  lg:grid-cols-3     /* Desktop: 3 columns */
  xl:grid-cols-4     /* Large: 4 columns */
  gap-6
"
```

### Common Patterns

#### Container

```typescript
className="container mx-auto px-4"
```

#### Card

```typescript
className="
  bg-[var(--color-card)]
  rounded-lg
  overflow-hidden
  border border-[var(--color-border)]
  transition-transform
  hover:scale-105
  hover:shadow-xl
"
```

#### Button

```typescript
className="
  px-4 py-2
  rounded-lg
  bg-[var(--color-primary)]
  text-[var(--color-primary-foreground)]
  font-medium
  transition-all
  hover:opacity-90
  disabled:opacity-50
  disabled:cursor-not-allowed
"
```

#### Input

```typescript
className="
  w-full
  px-4 py-2
  rounded-lg
  bg-[var(--color-input)]
  border border-[var(--color-border)]
  text-[var(--color-foreground)]
  placeholder:text-[var(--color-muted-foreground)]
  focus:outline-none
  focus:ring-2
  focus:ring-[var(--color-ring)]
  transition-all
"
```

## Gradients

### Text Gradients

```typescript
className="
  bg-gradient-to-r
  from-[var(--color-primary)]
  to-[var(--color-accent)]
  bg-clip-text
  text-transparent
"
```

### Background Gradients

```typescript
className="
  bg-gradient-to-br
  from-[var(--color-background)]
  via-[var(--color-card)]
  to-[var(--color-background)]
"
```

## Animations

### Transitions

```typescript
// Smooth transitions
className="transition-all duration-200"

// Transform on hover
className="transition-transform hover:scale-105"

// Color transitions
className="transition-colors hover:text-[var(--color-primary)]"
```

### Custom Animations

```css
/* In globals.css */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.animate-fadeIn {
  animation: fadeIn 0.3s ease-in;
}
```

## Typography

### Fonts

```typescript
// In layout.tsx
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
```

### Usage

```typescript
// Body text uses Geist Sans
className="font-sans"

// Code uses Geist Mono
className="font-mono"

// Font weights
className="font-medium"  // 500
className="font-semibold" // 600
className="font-bold"     // 700
```

### Text Sizes

```typescript
className="text-sm"    // 0.875rem
className="text-base"  // 1rem
className="text-lg"    // 1.125rem
className="text-xl"    // 1.25rem
className="text-2xl"   // 1.5rem
className="text-3xl"   // 1.875rem
```

## Spacing

### Padding & Margin

```typescript
className="p-4"      // padding: 1rem
className="px-4"     // padding-left/right: 1rem
className="py-2"     // padding-top/bottom: 0.5rem
className="m-4"      // margin: 1rem
className="mx-auto"  // margin-left/right: auto (center)
```

### Gap (for Grid/Flex)

```typescript
className="gap-4"    // gap: 1rem
className="gap-x-6"  // column-gap: 1.5rem
className="gap-y-4"  // row-gap: 1rem
```

## Layout

### Flexbox

```typescript
className="
  flex
  items-center
  justify-between
  gap-4
"
```

### Grid

```typescript
className="
  grid
  grid-cols-1
  md:grid-cols-2
  lg:grid-cols-4
  gap-6
"
```

## Best Practices

### ✅ Do This

```typescript
// Use CSS variables
className="bg-[var(--color-primary)]"

// Mobile-first responsive
className="grid-cols-1 md:grid-cols-2 lg:grid-cols-4"

// Semantic spacing
className="container mx-auto px-4 py-12"

// Smooth transitions
className="transition-all duration-200"
```

### ❌ Avoid This

```typescript
// Hardcoded colors
className="bg-purple-600 text-white"

// Desktop-first
className="lg:grid-cols-1 md:grid-cols-2 grid-cols-4"

// Magic numbers
className="px-[23px] py-[17px]"

// No transitions
className="hover:bg-blue-500" // Instant change
```

## Dark Mode (Future)

When adding light mode support:

```css
@theme {
  /* Light mode */
  @media (prefers-color-scheme: light) {
    --color-background: oklch(98% 0.01 240);
    --color-foreground: oklch(15% 0.01 240);
    /* ... */
  }

  /* Dark mode (current) */
  @media (prefers-color-scheme: dark) {
    --color-background: oklch(15% 0.01 240);
    --color-foreground: oklch(95% 0.01 240);
    /* ... */
  }
}
```

## Accessibility

### Focus States

```typescript
className="
  focus:outline-none
  focus:ring-2
  focus:ring-[var(--color-ring)]
  focus:ring-offset-2
"
```

### Color Contrast

All OKLCH colors are designed for WCAG AA compliance:
- Text: Minimum 4.5:1 contrast ratio
- Large text: Minimum 3:1 contrast ratio

## Customization

### Adding New Colors

```css
/* In app/globals.css */
@theme {
  /* Existing colors... */

  /* New color */
  --color-success: oklch(70% 0.18 145);
  --color-success-foreground: oklch(15% 0.01 240);
}
```

### Usage

```typescript
className="bg-[var(--color-success)] text-[var(--color-success-foreground)]"
```
