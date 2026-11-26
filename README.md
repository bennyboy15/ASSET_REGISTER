# stack_template

Full-stack TypeScript starter.

- **Frontend** (`frontend/`): React, Vite, Tailwind, shadcn/ui, TanStack Query, axios, React Router
- **Backend** (`backend/`): Hono on Node, Drizzle ORM, Neon Postgres, Zod

## Setup

Requires Node and pnpm.

```sh
# 1. Install dependencies for root, backend and frontend (pnpm workspace)
pnpm install

# 2. Create env files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Then fill them in:

| File            | Variable       | Value                                         |
| --------------- | -------------- | --------------------------------------------- |
| `backend/.env`  | `DATABASE_URL` | Your Neon Postgres connection string          |
| `backend/.env`  | `PORT`         | Optional, defaults to `3000`                  |
| `frontend/.env` | `VITE_API_URL` | Backend URL, e.g. `http://localhost:3000`     |

If `frontend/.env` is missing, API calls hit the Vite server instead of the backend and quietly return the HTML page instead of JSON.

```sh
# 3. Create the database tables from backend/src/db/schema.ts
pnpm --filter backend db:push

# 4. Run frontend and backend together
pnpm dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:3000 (check http://localhost:3000/api/health)

## Scripts

Run from the repo root:

| Command                      | What it does                      |
| ---------------------------- | --------------------------------- |
| `pnpm dev`                   | Run backend and frontend together |
| `pnpm build`                 | Build both                        |
| `pnpm --filter backend dev`  | Run only the backend              |
| `pnpm --filter frontend dev` | Run only the frontend             |

`--filter <package>` runs any script in one package, e.g. `pnpm --filter backend db:push`.

Database (run with `pnpm --filter backend <script>`):

| Command       | What it does                                   |
| ------------- | ---------------------------------------------- |
| `db:push`     | Push the schema straight to the database (dev) |
| `db:generate` | Generate a migration from schema changes       |
| `db:migrate`  | Apply generated migrations                     |
| `db:studio`   | Open Drizzle Studio to browse data             |

## Adding things

- **API route:** add it in `backend/src/index.ts` under `/api/...`. Errors are returned as `{ error: string }`. Throw `HTTPException` from `hono/http-exception` to pick the status code.
- **Database table:** add it to `backend/src/db/schema.ts`, then run `db:push`.
- **Frontend data:** add a request function in `frontend/src/api/`, a TanStack Query hook in `frontend/src/hooks/`, and use the hook in a page.
- **Dependency:** run `pnpm add <pkg>` inside `frontend/` or `backend/` (or `pnpm --filter backend add <pkg>` from the root). There's one lockfile, at the root.
- **UI component:** `pnpm dlx shadcn@latest add <component>` from `frontend/`.

## Before deploying

- Set a CORS origin in `backend/src/index.ts` (it currently allows any origin).
- Set `VITE_API_URL` to the production backend URL when building the frontend.
