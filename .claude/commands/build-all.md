# Build All

Builds the entire project for production.

## Usage

```
/build-all
```

## What It Does

1. Runs type checking first
2. Runs linting
3. Executes production build: `pnpm build`
4. Reports build size and optimization results

## Build Process

```bash
# 1. Clean previous build (if needed)
# 2. Type check
pnpm typecheck

# 3. Lint
pnpm lint

# 4. Build
pnpm build
```

## Build Output

```
Route (app)                              Size
┌ ○ /                                    142 kB
└ ○ /_not-found                          871 B

○  (Static)  prerendered as static content
```

## Optimization Tips

- Use Next.js Image component for automatic optimization
- Enable bundle analyzer: `ANALYZE=true pnpm build`
- Check for large dependencies
- Use dynamic imports for code splitting
