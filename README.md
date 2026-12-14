# Mini Gambling Platform

Next.js 16 (App Router) + TypeScript. Work in progress.

## Install, run, test
```bash
npm install
npm run build && npm start   # or: npm run dev
```
Tests:
```bash
npm test
```

## Testing instructions
- A deposit of exactly 13.00 always fails, to show the error state.
- Data is kept in `data/store.json` and survives restarts. To reset, stop the server, delete the file and start it again.

Step-by-step UI instructions: TODO

## Demo players
These are demo accounts for the local mock, not secrets. They are listed here because the task requires it. Real secrets must only be passed through environment variables and never committed.

Credentials are read from environment variables. `npm install` creates `.env.local` from `.env.example`, which holds these demo values:

| Email | Password |
|---|---|
| alice@example.com | alice123 |
| bob@example.com | bob123 |

## Architecture overview
TODO

## Rendering and caching
TODO

## Key decisions and trade-offs
TODO

## Assumptions
- Pixel-perfect screen: Deposit, at the 1600px width of the Figma frame. Intentional differences: the header also shows the balance, the button shows the entered amount, and artwork and logos are placeholders.
- Fonts: the Figma typefaces (Inter, Archivo Black, Montserrat, Poppins; SIL Open Font License) are stored in `src/app/fonts`, so the build does not depend on Google Fonts.
- A session expires 24 hours after login.
- Stake limits are 1.00 to 100.00 (not set by the task).
- A failed deposit does not move the balance, so it is not listed in history.
- The session cookie is not marked `Secure`, so the app works over plain HTTP locally.

## What's missing / next steps
- No rate limit on login or other requests.
- No limit on the size of `data/store.json`; a real backend would use a database.
- The store works for a single server process only.

## Time spent
TODO
