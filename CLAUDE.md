@AGENTS.md

# Project rules
- Write simple, readable code: clear names, small functions that read step by step. Nothing built "for later".
- Prefer less code that is easy to explain.
- No repeated string literals: use `as const` objects from `src/shared/constants.ts`, in application code and tests.
- No code comments. Exception: something truly critical that code cannot express. Prefer clear names and small functions instead.
- Next.js 16 App Router, TypeScript strict, Tailwind CSS v4.
- Design tokens live in `@theme` in `src/app/globals.css`. No arbitrary values like `bg-[#8a2be2]` or `grid-cols-[1.6fr_1fr]`.
  - A repeated or meaningful value (colour, radius, shadow, font) becomes a token in `@theme`.
  - A one-off layout gets a named `@utility` in `globals.css`.
  - Otherwise use the standard Tailwind scale (`h-10`, `py-6.25`).
- Repeated styles go into components in `src/components/`, grouped by area: `ui` (shared basics), `layout`, `cashier`, `game`, `history`, `auth`.
- Money is stored and calculated in integer cents only.
- Balance and game outcome are decided on the server only.
- Client components never import from `src/server/`.
- No new libraries without my approval.
- Never delete files without my approval.
- Show a short plan before writing code.

- Never hardcode sensitive data (passwords, keys, tokens, secrets) in code or tests. Read it from environment variables: real values in `.env.local` (not committed), variable names and demo values in `.env.example`. Tests use their own fake values.

# Decisions
- Game: Coin Flip. RTP 99% (9900 bp), multiplier 1.98x (198).
- payoutCents = Math.floor(stakeCents * 198 / 100)
- API: Route Handlers. After a POST the client calls `router.refresh()`. Tests: Vitest.
- Store: in memory plus a JSON file. Game config is not cached.
- Do not upgrade Next.js or other dependencies without my approval.

# Context (local, not committed)
- `docs/SPEC.md`: task requirements. It wins over any other document.
- `docs/PLAN.md`: stages and progress.
- `docs/ARCHITECTURE.md`: structure, data model, API, money rules.

# Workflow
1. Read the relevant parts of the files above.
2. Show a short plan and ask about anything unclear.
3. Write code and tests, keep changes small.
4. Run `npm run build`, `npm run lint` and tests (once added).
5. Tick the box in `docs/PLAN.md` and explain the changes to me in Russian.
6. After finishing a stage, suggest a commit message (Conventional Commits). Do not commit yourself.
