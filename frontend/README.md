# QuizSphere Frontend

React 19 + TypeScript SPA for QuizSphere. Talks **only** to the API Gateway — never to
QuestionService or QuizService directly.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router · Axios · TanStack Query · Zustand ·
React Hook Form · Radix UI primitives · Lucide icons

## Getting started

```bash
npm install
cp .env.example .env   # VITE_API_BASE_URL, defaults to http://localhost:8765
npm run dev
```

Requires the backend stack (`docker compose up` from the repo root) to be running for data to load.

## Scripts

- `npm run dev` — start the Vite dev server
- `npm run build` — type-check (`tsc -b`) and build for production
- `npm run preview` — preview the production build locally
- `npm run lint` — run oxlint

## Structure

```
src/
├── app/            # router, providers (React Query client, etc.)
├── components/
│   ├── ui/         # shadcn-style primitives (button, card, dialog, ...)
│   ├── layout/      # navbar, footer, app shell
│   └── common/      # shared building blocks (empty/error states, spinner, ...)
├── features/        # one folder per domain area (quiz, categories, leaderboard, ...)
│   └── */
│       ├── api/      # axios calls for that feature
│       ├── hooks/     # TanStack Query hooks
│       ├── pages/     # route-level components
│       └── types/
├── hooks/            # cross-feature hooks
├── lib/              # axios instance, query client, cn() helper
├── store/            # Zustand stores (theme, quiz attempt, local leaderboard)
└── types/            # shared API types matching backend DTOs
```

## Notes

- The quiz-taking flow, scoring, and answer review run against real backend endpoints.
- The Leaderboard is entirely client-side (`localStorage`, via a persisted Zustand store) since the
  backend does not persist quiz results.
