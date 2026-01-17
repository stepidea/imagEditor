# Repository Guidelines

## Project Structure & Module Organization

- `app/`: Next.js App Router pages and layout (`app/layout.tsx`, `app/page.tsx`) plus global styles (`app/globals.css`).
- `components/`: App-level React components (marketing sections, editor UI).
- `components/ui/`: shadcn/ui + Radix-based primitives (keep these generic and reusable).
- `hooks/`: Shared React hooks.
- `lib/`: Shared utilities (notably `lib/utils.ts` with `cn()` for Tailwind class merging).
- `public/`: Static assets served at `/` (icons, sample images).
- `styles/`: Legacy/extra CSS (currently `app/globals.css` is the one imported by the app).

Path aliases are configured in `tsconfig.json` (e.g. `@/components`, `@/lib`).

## Build, Test, and Development Commands

This repo is a Next.js + TypeScript app. Prefer `pnpm` (there is a `pnpm-lock.yaml`).

- `pnpm install`: Install dependencies.
- `pnpm dev`: Run the local dev server.
- `pnpm build`: Create a production build.
- `pnpm start`: Start the production server (after `build`).
- `pnpm lint`: Run linting (note: the script currently calls `eslint .`; ensure ESLint is installed/configured or adjust to `next lint`).

## Coding Style & Naming Conventions

- Language: TypeScript + React (`.ts`, `.tsx`), using the Next.js App Router.
- Styling: Tailwind CSS v4 (see `postcss.config.mjs` and `app/globals.css`). Prefer Tailwind utilities over ad-hoc CSS.
- Imports: use path aliases (`@/...`) instead of deep relative paths.
- Components: PascalCase filenames for React components (e.g. `components/editor-section.tsx`), `export default` for top-level pages.

## Testing Guidelines

No test framework or `test` script is currently configured. If you add tests, keep them close to the feature area and use a standard naming pattern like `*.test.ts(x)` or `*.spec.ts(x)`, and add a corresponding `pnpm test` script.

## Commit & Pull Request Guidelines

There is no Git history in this workspace to infer conventions. Recommended defaults:

- Commits: use Conventional Commits (e.g. `feat: add crop tool`, `fix: handle empty prompt`).
- PRs: include a short description, screenshots for UI changes, and clear verification steps (at minimum `pnpm dev` + a quick manual check, plus `pnpm build` when feasible).

## Security & Configuration Tips

- Store secrets in `.env.local` and do not commit them.
- `next.config.mjs` currently ignores TypeScript build errors; treat this as a convenience for iteration, not a quality bar—validate locally before merging.
