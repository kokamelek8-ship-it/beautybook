# BeautyBook: guide for Claude Code

Beauty salon booking website for Kosovo and North Macedonia. The founder is a beginner: explain in plain English and keep code simple.

**Always read every file in `docs/` before making changes.**

## Stack

- `frontend/`: React + Vite, plain CSS (port 5173)
- `backend/`: Node.js + Express, SQLite through `better-sqlite3` (port 3000)
- Plain JavaScript modules, no TypeScript. One `npm install` in the main folder covers both.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install everything |
| `npm run dev` | Start website and backend |
| `npm run db:migrate` | Create or update the database |
| `npm test` | Backend tests |
| `npm run build` | Build the website |

Run `npm test` and `npm run build` before each commit.

## Rules

- `docs/rules-and-flows.md` decides behaviour. Refer to rules by number (BR-01). Change the document before the code.
- Do not add anything from "Not included in version one" without asking.
- Never edit a migration that has been used. Add the next number, such as `002_...sql`.
- Store times in UTC and money in whole cents.
- Never commit `.env`, passwords or the database.
- Never invent interviews, salons, reviews, prices or statistics. Only the founder fills in the interviews.
- Page text goes in `frontend/src/content/`, not in components, so it can be translated.
- Colours and sizes come from `frontend/src/styles/tokens.css`. Gold and rose pink are never text on white; use plum.
- Design for phones first. Check 360 px and 1280 px.
