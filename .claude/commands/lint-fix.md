# Lint and Fix

Runs ESLint with auto-fix for common issues.

## Usage

```
/lint-fix
```

## What It Does

1. Runs `pnpm lint` to check for linting errors
2. Attempts to auto-fix issues where possible
3. Reports remaining issues that need manual fixes

## Common Linting Rules

### React Hooks Rules

```typescript
// ❌ Error: React Hook "useState" is called conditionally
if (condition) {
  const [state, setState] = useState(0);
}

// ✅ Fix: Hooks must be called at the top level
const [state, setState] = useState(0);
if (condition) {
  // use state here
}
```

### Missing Dependencies

```typescript
// ❌ Error: React Hook useEffect has a missing dependency
useEffect(() => {
  fetchData(id);
}, []);

// ✅ Fix: Include all dependencies
useEffect(() => {
  fetchData(id);
}, [id]);
```

### Unused Variables

```typescript
// ❌ Error: 'data' is assigned but never used
const data = fetchData();

// ✅ Fix: Remove or use the variable
const data = fetchData();
console.log(data);
```
