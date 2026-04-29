---
inclusion: always
---
# Stride — Tech Stack & Conventions

## Stack
- **Build:** Vite 5
- **UI:** React 18 + React Router v6
- **Styling:** Tailwind CSS 3 (custom `brand` palette green→teal)
- **State:** Zustand (single store at `src/store/useStore.js`)
- **Charts:** Recharts
- **Backend (optional):** Supabase (Postgres + Auth). Gated on `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`. When absent the app runs fully on `localStorage`.
- **Auth:** `src/lib/auth.js` — hybrid provider (Supabase ↔ local). Same async API either way.
- **Data:** `src/lib/db.js` — hybrid repository (Supabase ↔ localStorage). Same async API either way.
- **Hosting:** Netlify SPA (`netlify.toml` + redirect to `/index.html`)

## Commands
```bash
npm install      # first-time
npm run dev      # local dev at :5173
npm run build    # production build → dist/
npm run preview  # preview the built bundle
```

## Env vars
Copy `.env.example` → `.env.local`.
- `VITE_SUPABASE_URL`      — project URL from supabase.com
- `VITE_SUPABASE_ANON_KEY` — public anon key
- `VITE_ADS_ENABLED`, `VITE_ADSENSE_CLIENT` — optional ads

## Project layout
```
src/
  App.jsx                  # routes + auth guards
  main.jsx                 # entry, BrowserRouter
  index.css                # Tailwind layers + component classes
  components/
    Navbar.jsx, QuoteCarousel.jsx, AdSlot.jsx,
    ImpactStats.jsx, LeaderboardTeaser.jsx, ShareButton.jsx
  pages/
    Home.jsx               # public
    Login.jsx               # public (magic link in supa mode)
    Leaderboard.jsx         # public (Coming Soon UI)
    Share.jsx               # public, /s/:id — shareable card
    Profile.jsx             # private
    Goals.jsx               # private (needs profile)
    Tracker.jsx             # private (needs profile)
    Dashboard.jsx           # private (needs profile, lazy)
  lib/
    supabase.js             # client + hasSupabase flag
    auth.js                 # hybrid auth
    db.js                   # hybrid data repository
    storage-local.js        # low-level localStorage helper
    date.js                 # date keys + formatting
  data/
    activities.js           # dropdown catalog + calorie + icon
    quotes.js
    events.js
  store/
    useStore.js             # zustand store (async actions)
supabase/
  schema.sql                # run once per Supabase project
```

## Conventions
- **Components never touch storage directly.** Go through the store.
- **Store actions are async.** Always `await` in handlers; the store exposes `ready` boolean.
- **Activity IDs are stable.** Don't rename — logs reference them.
- **Date keys:** `YYYY-MM-DD` via `lib/date.js#todayKey`.
- **Storage keys (local mode):** `stride:v1:<userId>:<slice>`; bump `v1` on breaking changes.
- **No secrets in repo.** Env vars prefixed `VITE_`.
- **Mobile first.** All new pages must look right at 360px width.

## Adding a new activity
Edit `src/data/activities.js`. Required fields:
`{ id, label, icon, unit, defaultTarget, caloriesPerUnit, category }`. Don't rename existing `id`s.

## Adding a new page
1. Create `src/pages/MyPage.jsx`.
2. Register in `src/App.jsx` under `<Routes>`; wrap in `<Private>` or `<Private needsProfile>` if auth-gated.
3. Add a `NavLink` in `src/components/Navbar.jsx` (both desktop and mobile branches).

## Backend switching
- **Local-only dev:** leave `VITE_SUPABASE_*` empty. All reads/writes hit localStorage.
- **With backend:** set env vars; run `supabase/schema.sql` on your project.
  - `lib/auth.js` + `lib/db.js` detect `hasSupabase` and switch transparently.
  - Store actions stay identical.

## Magic link & OAuth URLs
In Supabase → Authentication → URL Configuration, add:
- **Site URL:** your Netlify URL, e.g. `https://stride-daily.netlify.app`
- **Additional redirect URLs:** `http://localhost:5173`, `http://localhost:5173/tracker`
