# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Book-log is a React 19 + TypeScript frontend app built with Vite 7. Currently at scaffold stage (default Vite template). Package manager is pnpm.

## Commands

- `pnpm dev` — Start dev server with HMR
- `pnpm build` — Type-check (`tsc -b`) then bundle with Vite
- `pnpm lint` — Run ESLint across all `.ts`/`.tsx` files
- `pnpm preview` — Preview production build locally

No test framework is configured yet.

## Architecture

- **Entry point**: `index.html` → `src/main.tsx` → `src/App.tsx`
- **Styling**: Plain CSS imports (no CSS modules, no Tailwind)
- **No routing, state management, or backend/API layer** is set up yet

## TypeScript Configuration

Strict mode with additional checks enabled:
- `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`
- `verbatimModuleSyntax: true` — must use `import type` for type-only imports
- `erasableSyntaxOnly: true`
- Target: ES2022, JSX: `react-jsx` (no React import needed)

## Linting

ESLint v9 flat config with:
- `typescript-eslint` recommended rules
- `eslint-plugin-react-hooks`
- `eslint-plugin-react-refresh`
