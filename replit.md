# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## App: Arabic for Kids

A gamified, interactive Arabic language learning web app for children (ages 4–10).

### Features
- **5 game types**: Alphabet (letter learning with audio), Matching, Quiz (multiple choice), Listening (hear & find), Tracing (canvas drawing)
- **10 lessons** covering 28 Arabic letters across beginner/intermediate/advanced levels
- **Gamification**: 1-3 stars per lesson, 5 badge types, daily streak tracking
- **Arabic audio**: Web Speech API with lang="ar-SA"
- **Arabic font**: Amiri from Google Fonts, right-to-left rendering
- **Animations**: Framer Motion, canvas-confetti on lesson completion
- **Mobile-friendly**: Large touch targets, responsive layout

### Routes
- `/` — Home screen with progress summary and lesson grid
- `/lessons` — All lessons map
- `/lessons/:lessonId` — Lesson player (intro → game → result)
- `/stats` — Progress, badges, recent activity

### Architecture
- **Frontend**: `artifacts/arabic-kids` (React + Vite + Tailwind)
- **Backend**: `artifacts/api-server` (Express 5 + Drizzle ORM)
- **DB Schema**: `lib/db/src/schema/progress.ts` — `player_progress`, `lesson_progress`, `badges` tables
- **API**: `artifacts/api-server/src/routes/lessons.ts` + `progress.ts`
- **OpenAPI spec**: `lib/api-spec/openapi.yaml`
- **Generated hooks**: `lib/api-client-react/src/generated/api.ts`

### Lesson data
Lesson content is hardcoded in `artifacts/api-server/src/routes/lessons.ts` (10 lessons, 28 letters). Progress is stored in PostgreSQL.
