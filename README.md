# Mini Gambling Platform

A small gambling platform: wallet (deposit, withdraw, history) and one game, Coin Flip. Everything a backend would do is mocked inside the Next.js app. There is no database and no external service.

Main libraries: Next.js 16.5 (App Router), React 19, TypeScript (strict), Tailwind CSS v4, Vitest, ESLint. No state or data-fetching library: the app uses Server Components, Route Handlers and `router.refresh()`.

## Screenshots
Desktop: Deposit (built to match the Figma frame at 1600 px), Coin Flip after a win, history, payout rates. Mobile (390 px): Coin Flip and Deposit.

<img src="screenshots/deposit.png" alt="Deposit" width="720">
<img src="screenshots/game.png" alt="Coin Flip" width="720">
<img src="screenshots/history.png" alt="Transaction history" width="720">
<img src="screenshots/rates.png" alt="Payout rates" width="720">
<img src="screenshots/mobile.png" alt="Mobile: Coin Flip and Deposit" width="360">

## Install, run, test
Requires Node.js 20.9 or newer.

```bash
npm install                   # one command to install
npm run build && npm start    # one command to run the production build (or: npm run dev)
npm test                      # one command to test
```

Open http://localhost:3000. `npm install` also creates `.env.local` from `.env.example` (the demo player credentials), if it does not exist yet.

## Demo players
These are demo accounts for the local mock, not secrets. They are listed here because the task requires it. Real secrets must only be passed through environment variables and never committed.

Credentials are read from environment variables (`DEMO_PLAYER_1_EMAIL`, `DEMO_PLAYER_1_PASSWORD`, and the same for player 2). `.env.example` holds these demo values:

| Email | Password |
|---|---|
| alice@example.com | alice123 |
| bob@example.com | bob123 |

Both players start with a balance of 0.00 EUR.

## Testing instructions
1. Start the app (see above) and open http://localhost:3000. You are sent to the login page.
2. Log in as `alice@example.com`. You land on the game. The header shows the balance (`€0.00`) on every page.
3. **Deposit** (menu in the top right, or the Deposit button).
   - Click `50€`, then "Continue to deposit €50.00". The header balance becomes `€50.00` and a green notice appears.
   - Type `4.99`: the button is disabled and an error says the amount is below the minimum. `1000.01` is above the maximum. `12.345` has too many decimals.
   - Type `13`: the mock payment provider declines exactly this amount. You see an error and the balance does not change.
   - Double-click "Continue" quickly: only one deposit is made.
4. **Withdraw**. Type an amount above your balance: it is rejected. Withdraw `10`: the balance drops at once.
5. **Coin Flip** (the Casino link or the game page).
   - Before betting you see the win chance (50%), the multiplier (1.98×) and the payout for your stake. Change the stake: the payout changes. Stake limits are 1.00 to 100.00 and you cannot stake more than your balance.
   - Click the bet button. The coin spins and lands on the result from the server. Only then does the notice show win or loss and the balance in the header update.
   - Double-click the bet button: only one bet is placed.
   - "Recent bets" lists your last 5 bets.
6. **History**. Each deposit, withdrawal, bet and win is listed newest first, with date and time (UTC), a signed amount, the balance after it and the status. Bet rows show your choice and the outcome. Make more than 10 entries to see the pagination.
7. **Rates**. The page shows RTP, house edge, win chance, multiplier, min/max bet and a payout table.
8. **Data isolation**. In a private window log in as `bob@example.com`: balance `€0.00` and an empty history. Alice's data is not visible.
9. **Logout**. Choose "Log out" in the menu. Opening `/game` or `/history` now redirects to the login page.
10. **Persistence**. Data is kept in `data/store.json`. Stop the server and start it again: the balances and history are still there. To reset everything, stop the server, delete `data/store.json` and start it again.

The unit tests cover limits, rounding, the bet settlement, repeated requests with the same key, a failing deposit, a save that fails halfway and data isolation between players (see Testing below).

## Architecture overview
```
src/
  app/          Routes: pages (Server Components), layouts, Route Handlers in app/api
  components/   UI components, grouped as ui, layout, cashier, game, history and auth. Client components are marked "use client"
  client/       Browser-only code: fetch helper and hooks (useMoneyAction, useCoinFlip, useCashierForm)
  server/       The mocked backend: config, store, auth, wallet, bets, history, queries
  shared/       Pure code used on both sides: constants, types, money and payout maths
```

**Where the UI ends and the backend begins.** Everything in `src/server` is the mocked backend. Client components never import from it. The UI reaches it in two ways only: Server Components call `src/server/queries.ts` to read data, and the browser sends mutations to the Route Handlers in `src/app/api` (`login`, `logout`, `deposit`, `withdraw`, `bet`). Replacing the mock with a real backend means replacing `src/server` and keeping the same request and response shapes.

**The mocked backend.**
- `store.ts` keeps all data (balances, transactions, sessions, processed requests) in memory and writes it to `data/store.json`. An update works on a copy and replaces the file atomically (write to a temporary file, then rename), so a crash cannot leave half-written data.
- `auth.ts`, `session.ts`: login checks the credentials from the environment and sets an HTTP-only, `SameSite=Lax` cookie with a random token. A session lasts 24 hours.
- `wallet.ts`, `bets.ts`: pure functions that validate and calculate. They return the ledger entries to write and do not touch the store.
- `cashier.ts`: runs an operation against the store (deposit, withdrawal, bet) and writes the entries.
- `config.ts`: limits, game configuration, failing amount, page size, simulated latency.

**How a bet flows through the system.**
1. `CoinFlip` validates the stake in the browser with the same `validateAmount` function the server uses, and shows the payout from the shared `payoutCents` function.
2. `POST /api/bet` sends `{ choice, stakeCents, configVersion, idempotencyKey }`. The key is created once per intent and reused if the request has to be retried.
3. The Route Handler finds the player from the session cookie and parses the body.
4. `placeBet` runs one `store.update`. Inside it: if the key was already processed, the stored result is returned. Otherwise `settleBet` checks the config version, the choice, the stake limits and the balance, picks the outcome with `crypto.randomInt`, and builds the ledger entries (the stake, and the win if any). The entries and the new balance are written together.
5. The response contains the new balance and the bet (choice, outcome, stake, multiplier, payout).
6. The browser spins the coin until it lands on the outcome from the response, shows the result, then calls `router.refresh()`. The server components render again, so the header balance and the recent bets are up to date.

## Rendering and caching
**Server-rendered:** every page, the layout, the header with the balance, the history, the recent bets and the Payout Rates page. They read data directly from the server code, so the HTML already contains the numbers and no loading spinner or client-side fetch is needed.

**Client-rendered:** only what needs interaction: the login form, the deposit and withdraw form, the Coin Flip panel (including the coin animation), and the menu. They get their data as props from the server components.

**Caching:** nothing is cached on purpose. I do not use `use cache`, `revalidate` or `fetch` caching. All player pages read the session cookie, so Next.js renders them on every request; the balance and history must never be stale or shown to another player. Only the static assets (JavaScript, CSS, fonts) are cached by the browser, as Next.js does by default (they have content hashes in their names). After a mutation the client calls `router.refresh()`, which asks the server for fresh data.

**How the Payout Rates page picks up a configuration change.** The page reads the same `gameConfig` object that `settleBet` uses, through `getGameOffer`/`getGameConfig` in `queries.ts`. Because the page is rendered per request and nothing in between is cached, it shows the current configuration on every load. In this mock the configuration is a TypeScript module, so changing it means editing `src/server/config.ts` and rebuilding. A real backend would read it from a database or a service on each request (or with a short revalidation time). The configuration also has a `version`. The client sends the version it displayed with each bet. If the configuration changed in between, the server refuses the bet with `config_changed` and the page refreshes with the new rates, so a player can never be paid a payout different from the one shown.

## Key decisions and trade-offs
- **Game: Coin Flip.** One fixed multiplier keeps the rounding rules simple to explain.
- **Money in integer cents.** No floating point. Input is parsed from text with a strict pattern (`"12.5"` becomes `1250`, at most two decimals); amounts are formatted only for display.
- **Rounding.** Multiplier = RTP / win probability, in integers: RTP 99% (9900 basis points) and a 50% chance (5000) give 1.98× (stored as 198 hundredths, rounded down if not exact). Payout = `floor(stake × multiplier)` in cents, so a payout is never rounded in the player's favour. A stake of 5.05 pays `floor(505 × 1.98) = 999` cents = 9.99. The payout includes the stake. The payout shown before the bet and the payout paid come from the same function in `src/shared/payout.ts`, so they cannot differ.
- **The server decides.** Outcome, balance and limits are checked on the server; the client validates only for quick feedback.
- **Double clicks and failures halfway.** The client locks the action while a request is in flight. Every money operation also carries an idempotency key and the server stores the result per key, so a repeated request returns the stored result instead of charging twice (a key reused for a different request is refused). A bet writes the stake and the win in one store update: all or nothing. After a network error the client keeps the same key, so a retry is safe.
- **Route Handlers plus `router.refresh()`, no data library.** The data is small and every page is server-rendered, so after a change the simplest way is to render again.
- **The balance changes after the coin stops.** The response arrives before the animation ends, and an earlier header update would reveal the result. The client holds `router.refresh()` until the coin has landed (errors refresh at once).
- **Tailwind CSS v4 with design tokens.** Colours, radii, shadows, type sizes and fonts from Figma are tokens in `@theme` (`src/app/globals.css`). Repeated UI lives in components (`Panel`, `Button`, `TextField`, `Notice`, `GameStat`). No arbitrary values in class names. Responsive from 390 px; Deposit matches the Figma frame at 1600 px.
- **Fonts** (Inter, Archivo Black, Montserrat, Poppins; SIL Open Font License) are stored in `src/app/fonts` and loaded with `next/font/local`, so the build does not depend on Google Fonts.

## Error and loading states
- While a request runs the button shows "Processing…" (or "Flipping…") and is disabled; the coin bobs while it waits. The mock adds a 400 ms delay so these states are visible.
- Validation errors show under the form before anything is sent. Server errors (declined payment, not enough balance, changed game rules, network problem) are shown as plain-language notices. An expired session sends the player to the login page.
- `loading.tsx` shows while a page renders and `error.tsx` catches unexpected rendering errors.

## Testing
`npm test` runs Vitest. It covers:
- amount parsing, limits and formatting;
- the multiplier, the payout and rounding, and settling a bet (win, loss, limits, insufficient balance, changed config version, ledger entries);
- deposits and withdrawals, a double-clicked bet applied once, a key reused for another amount, a save that fails halfway, a restart, and data isolation between two players;
- login, logout and session expiry; history pages and recent bets.

## Assumptions
- Pixel-perfect screen: Deposit, at the 1600 px width of the Figma frame. Intentional differences: the header also shows the balance, the button shows the entered amount, and artwork and logos are placeholders (the brief says not to copy game artwork and provider logos).
- A session expires 24 hours after login.
- Stake limits are 1.00 to 100.00 (the task does not set them). Deposit and withdraw limits are 5.00 to 1,000.00.
- A deposit of exactly 13.00 fails, to show the error state. A failed deposit does not move the balance and is not listed in history.
- Both players start with 0.00 EUR.
- The session cookie is not marked `Secure`, so the app works over plain HTTP locally.
- The decorative items in the design (navigation, level bar, notifications, welcome offer, providers row, language switch) are not interactive. They are shown dimmed on purpose, so the player can see at a glance that they cannot be clicked.

## What's missing / next steps
- A real backend and database: balances as a ledger with transactions, and a unique constraint on the idempotency key.
- No rate limit on login or other requests, no CSRF token (only `SameSite=Lax` on the cookie), and the cookie is not `Secure`.
- `data/store.json` grows without a limit and works for a single server process only.
- More games: the payout and settlement code is separate from the wallet, so a game would add its own config, settlement function and panel.
- More currencies: money is a number of cents, so a currency code would be added to the balance, the limits and the formatting.
- A real payment provider: replace the failing-amount rule with a provider call and a webhook, and add pending and failed states to the history.
- End-to-end tests of the main flows in a browser.

## Time spent
About 4 hours, working with an AI assistant.
