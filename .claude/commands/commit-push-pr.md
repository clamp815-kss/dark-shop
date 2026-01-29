# Commit, Push, and Create PR

Commits changes, pushes to remote, and creates a pull request.

## Usage

```
/commit-push-pr
```

## Steps

1. Run type checking: `pnpm typecheck`
2. Run linting: `pnpm lint`
3. Stage all changes: `git add .`
4. Create commit with descriptive message
5. Push to remote branch
6. Create pull request using `gh pr create`

## Example Commit Messages

```
feat: add product filtering functionality
fix: resolve cart state sync issue
refactor: improve component structure
docs: update README with deployment steps
style: apply dark theme to checkout page
```

## PR Template

```markdown
## Summary
[Brief description of changes]

## Changes
- [List of changes]

## Testing
- [ ] Type checking passed
- [ ] Linting passed
- [ ] Manual testing completed

## Screenshots (if applicable)
[Add screenshots]
```
