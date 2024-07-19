# Contributing

Thanks for your interest! Small PRs welcome.

## Dev setup

```bash
git clone <repo>
cd react-hooks-collection
npm install
npm test -- --watch
```

## Style

- Strict TypeScript, explicit return types on public API
- Keep zero runtime dependencies
- One hook per file, one export per file
- Tests for every new hook (Vitest)
- Conventional commits: `feat:`, `fix:`, `test:`, `docs:`, `refactor:`

## PR checklist

- [ ] Tests pass: `npm test`
- [ ] Lint passes: `npm run lint`
- [ ] Build succeeds: `npm run build`
- [ ] Added a short description in README if it's a new hook
