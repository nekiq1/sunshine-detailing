# Architecture

Pragmatic SPA:

- Vite as bundler and dev server
- React 19 + TypeScript
- Tailwind CSS v4 (via @tailwindcss/vite)
- Data layer in `src/data` (prices, content)
- Sections as pure presentational components
- No heavy state management — local useState is enough
- Form currently simulates submit (extend with API / Telegram bot)

Folders matching Neo Digital conventions:

- `server/` — future Express / Hono handlers if needed
- `api/` — route stubs
- `data/` — static JSON / seed data
- `design/` — design tokens, Figma exports
- `scripts/` — deploy / generate helpers
- `.github/` — CI workflows
