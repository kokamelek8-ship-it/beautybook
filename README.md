<p align="center"><img src="docs/brand/app-icon-dark.svg" alt="BeautyBook" width="96"></p>

# BeautyBook

**Your Beauty. Your Time. Your Booking.**

A beauty salon booking platform for Kosovo and North Macedonia, for phones and laptops. Customers find salons, compare services and prices, and book online.

**Status:** Weekend 2. The landing page, backend health check and first database tables are ready. Sign-up and booking are not built yet.

## Start it on your computer

You need [Node.js](https://nodejs.org/) (the LTS version, 22.12 or newer) and [Git](https://git-scm.com/).

1. Download the project and open its folder:

   ```bash
   git clone https://github.com/kokamelek8-ship-it/beautybook.git
   ```

   ```bash
   cd beautybook
   ```

2. Install everything (needed the first time, and after packages change):

   ```bash
   npm install
   ```

3. Create the database:

   ```bash
   npm run db:migrate
   ```

4. Start the website and the backend:

   ```bash
   npm run dev
   ```

5. Open these in your browser:
   - Website: <http://localhost:5173>
   - Backend check: <http://localhost:3000/health>, which should show `"status":"ok"`

To stop, press `Ctrl + C` in the terminal.

## Where things are

| Place | What is inside |
|---|---|
| `frontend/` | The website people see (React + Vite) |
| `frontend/src/content/en.js` | All the text on the page. Change words here |
| `frontend/src/styles/tokens.css` | Brand colours and sizes |
| `backend/` | The server (Node.js + Express) |
| `backend/migrations/` | Files that create the database tables |
| `backend/data/` | Your local SQLite database. It is never uploaded |
| `docs/` | [Business plan](docs/business.md), [brand book](docs/brand-book.md), [rules and flows](docs/rules-and-flows.md) |

## Other commands

| Command | What it does |
|---|---|
| `npm test` | Checks the backend and the database rules |
| `npm run build` | Checks that the website can be published |

## Next steps

1. Complete the two real interviews in the [business plan](docs/business.md#9-customer-interviews).
2. Check that the name is free to use.
3. Confirm the [founder decisions](docs/rules-and-flows.md#10-decisions-for-the-founder).
4. Plan sign-up and sign-in.
