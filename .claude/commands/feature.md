Add the following feature: $ARGUMENTS

Process:
1. Think through what files need to change or be created
2. Implement the feature using existing patterns:
   - Named exports
   - `import type` for type-only imports
   - Tailwind for all styling
   - Custom hooks in `src/hooks/` if logic is reusable
   - Shared types in `src/types/index.ts`
3. After implementation, run `npx tsc --noEmit`
4. Run `npm run lint`

Keep scope tight. Only build what was asked.
