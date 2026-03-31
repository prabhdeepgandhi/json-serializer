Debug and fix the following issue: $ARGUMENTS

Process:
1. Read the relevant files first — don't guess
2. Identify the root cause
3. Make the minimal change that fixes it
4. Run `npx tsc --noEmit` to confirm no type errors introduced
5. Run `npm run lint` to confirm no lint errors introduced

Do not refactor surrounding code. Fix only what's broken.
