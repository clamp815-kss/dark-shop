# Type Check All

Runs TypeScript type checking across the entire project.

## Usage

```
/typecheck-all
```

## What It Does

1. Runs `pnpm typecheck` (which executes `tsc --noEmit`)
2. Reports any type errors found
3. Suggests fixes for common type issues

## Common Type Errors

### Missing Types

```typescript
// ❌ Error
const data = await fetch("/api/data");

// ✅ Fix
const data: ApiResponse = await fetch("/api/data");
```

### Implicit Any

```typescript
// ❌ Error
function process(data) {
  return data.value;
}

// ✅ Fix
function process(data: { value: string }) {
  return data.value;
}
```

### Null/Undefined

```typescript
// ❌ Error
const user = users.find(u => u.id === id);
console.log(user.name);

// ✅ Fix
const user = users.find(u => u.id === id);
if (!user) throw new Error("User not found");
console.log(user.name);
```
