# perk-coding-round

React + TypeScript interview coding round project.

## Stack

- React 19, TypeScript 5.9 (strict)
- Vite 8 (dev server on port 3000)
- Tailwind CSS v4 via `@tailwindcss/vite`
- ESLint 9 with typescript-eslint

## Structure

```
src/
  components/   # UI components
  hooks/        # Custom React hooks
  types/        # Shared TypeScript types (index.ts)
  App.tsx       # Root component
  main.tsx      # Entry point
  index.css     # Tailwind import only
```

## Commands

```bash
npm run dev       # Start dev server (port 3000)
npm run build     # Type-check + production build
npm run lint      # ESLint
npm run preview   # Preview production build
npx tsc --noEmit  # Type-check only
```

## Code Rules

- Named exports only — no default exports
- `import type` required for type-only imports (`verbatimModuleSyntax: true`)
- No enums, no namespaces — TypeScript `erasableSyntaxOnly` is enabled
- No unused locals or parameters — compiler enforces this
- All styling via Tailwind utility classes — no CSS files except `index.css`
- Run `npx tsc --noEmit` after any TypeScript changes

## Behavior

- Be terse. No summaries after completing tasks.
- Type-check after every `.ts` or `.tsx` change.
- Never add comments unless logic is non-obvious.
- Never add default exports.
- Never use enums.
