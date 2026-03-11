# CLAUDE.md

## Project

Carol Chase Memorial Site — a celebration-of-life tribute website for Carol Irene Newton Andrews Chase.

- **Stack**: Next.js 14+ (App Router), TypeScript, Tailwind CSS, Supabase (storage + database)
- **Package manager**: npm
- **Key directories**: `src/app/` (pages), `src/components/` (components), `src/lib/` (utilities), `public/` (static assets)

## Commands

- `npm test` -- run all tests
- `npm run lint` -- lint
- `npm run build` -- build
- `npm run dev` -- dev server

## Constraints

- All Supabase keys server-side only (use NEXT_PUBLIC_ only for anon key)
- No new dependencies without justification
- Images optimized via next/image
- Responsive-first: must work well on mobile

## Conventions

- Conventional commits: `feat:`, `fix:`, `chore:`, `docs:`, `test:`, `refactor:`
- TypeScript strict mode
- Tailwind for all styling — warm palette (soft golds, sage greens, warm whites, muted rose)
- Co-locate components with their styles

## Workflow

1. **Plan first.** Use `/plan-and-review` for non-trivial tasks.
2. **Verify.** Run build after every change. No "done" until green.
3. **Small diffs.** Touch only what's needed. No drive-by refactors.

## Do Not

- Commit to `main` directly (use feature branches)
- Add dependencies without flagging
- Use morose/dark theming — this is a celebration of life
- Hardcode Supabase credentials

## Lessons Learned

