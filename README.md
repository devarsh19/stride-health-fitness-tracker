# Stride

**Small steps, every day. Your health, on autopilot.**

A personal daily health & fitness tracker that keeps you accountable even after motivation fades. Set up to 5 daily goals, check them off, and watch streaks and calories stack up on a clean dashboard.

![React 18](https://img.shields.io/badge/React-18-61dafb) ![Vite 5](https://img.shields.io/badge/Vite-5-646cff) ![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8) ![Supabase](https://img.shields.io/badge/Supabase-optional-3ecf8e) ![Netlify](https://img.shields.io/badge/Deploy-Netlify-00c7b7)

## Features
- **Public Home** — hero, quotes carousel, impact numbers, leaderboard teaser, upcoming events
- **Auth** — email (magic link) + Google + guest. Hybrid: local mode for dev, Supabase in prod
- **Profile** — Name, Age, Gender, Weight, Height (personalizes calorie math)
- **Goals** — pick up to 5 from 30+ curated activities with icons
- **Daily card** — one card, check goals, live % + kcal + streak, **share as public link**
- **Dashboard** — 14d / 1m / 3m / 6m / 1y ranges with bar + line charts
- **Leaderboard** — page + Home teaser (Coming Soon UI today)
- **Share** — any user can generate a public `/s/:id` link of their day with sign-up CTA
- **Multi-user, multi-device** when Supabase is configured. `localStorage` fallback otherwise
- **Ad-ready** — placeholder slots on Home + Dashboard, toggled by env var
- **SEO** — meta, Open Graph, Twitter, JSON-LD, robots.txt, sitemap.xml, og-image.svg

## Quick start (local, no backend)
```bash
cd stride
npm install
npm run dev       # http://localhost:5173
```
That's it. Data lives in `localStorage`; no accounts needed.

## With Supabase (multi-user, multi-device)
1. Create a free Supabase project at supabase.com.
2. SQL Editor → paste `supabase/schema.sql` → Run.
3. Auth → URL Configuration:
   - Site URL: your deploy URL (e.g. `https://stride-daily.netlify.app`)
   - Additional redirect URLs: `http://localhost:5173`
4. (Optional) Enable Google provider under Auth → Providers.
5. Copy `.env.example` → `.env.local` and fill:
   ```
   VITE_SUPABASE_URL=...
   VITE_SUPABASE_ANON_KEY=...
   ```
6. Restart `npm run dev`. Magic link + Google sign-in now live.
7. On Netlify, add the same env vars under Site settings → Environment variables.

## Build
```bash
npm run build     # outputs dist/
npm run preview   # serve the built bundle locally
```

## Deploy to Netlify (free)
### Git-based (recommended)
1. Push to GitHub.
2. Netlify → Add new site → Import existing project.
3. `netlify.toml` handles build command + SPA redirect.
4. Add env vars. Redeploy.

### CLI (fastest first push)
```bash
npm i -g netlify-cli
netlify login
netlify init
netlify deploy --build --prod
```

### Drag-and-drop
`npm run build`, drop `dist/` onto https://app.netlify.com/drop.

## Project layout
See [`.kiro/steering/tech.md`](.kiro/steering/tech.md).

## Extending
- **Next features:** [`docs/KNOWLEDGE_BASE.md`](docs/KNOWLEDGE_BASE.md)
- **Product constraints:** [`.kiro/steering/product.md`](.kiro/steering/product.md)
- **Data model:** [`.kiro/steering/data-model.md`](.kiro/steering/data-model.md)
- **Ads:** [`docs/ADS.md`](docs/ADS.md)

## License
MIT — personal project.
