# Stride Knowledge Base

Quick reference for extending Stride. For architecture rules see `.kiro/steering/*.md`.

## Live roadmap

### Shipped
- Profile (name/age/gender/weight/height)
- 5-goal limit with icons, 30+ activities across 5 categories (incl. Strength & Body Building)
- Daily card with checks, streak, kcal, progress
- Dashboard with 14d / 1m / 3m / 6m / 1y ranges (auto day/week/month bucketing)
- Public Home with quote carousel, impact numbers, leaderboard teaser, upcoming events
- SEO: meta, OG, Twitter, JSON-LD, robots.txt, sitemap.xml, og-image.svg
- Ad slots (off by default, flip env var to enable — see `ADS.md`)
- **Hybrid backend**: Supabase when configured, localStorage otherwise
- **Share button** → public `/s/:id` cards with sign-up CTA
- **Leaderboard page** + Home teaser (Coming Soon)

### Near term
- [ ] Real leaderboard query (Supabase view over `logs` + `goals`), weekly cron refresh
- [ ] Real Google OAuth (already wired — just configure in Supabase dashboard)
- [ ] Edit goal target without delete+re-add
- [ ] Notes per day (free-text under the card)
- [ ] Custom goal activity
- [ ] Real events API (Eventbrite/Meetup by city)

### Mid term
- [ ] Weekly summary email (Supabase Edge Function + cron)
- [ ] PWA (`vite-plugin-pwa`) for offline + installable
- [ ] Dark mode
- [ ] Share card as PNG (html-to-image) for Instagram stories

### Long term
- [ ] Wearable integrations (Apple Health, Google Fit)
- [ ] Groups / challenges
- [ ] AI habit coach

## How to extend (checklist)
1. Update steering doc if it changes auth/data/conventions.
2. Data first — update `data-model.md` + `supabase/schema.sql` + `db.js`.
3. Store next — add async actions in `useStore.js`. Components never touch storage.
4. UI last — wired to store selectors only.
5. Build + preview locally. Then commit.

## Enabling Supabase
1. Create a free Supabase project at supabase.com.
2. In SQL Editor, paste `supabase/schema.sql` and run.
3. Auth → URL Configuration:
   - Site URL: your deploy URL (e.g. `https://stride-daily.netlify.app`)
   - Additional redirect URLs: `http://localhost:5173`
4. (Optional) Auth → Providers → Google → enable and paste your OAuth client credentials.
5. Settings → API → copy the **Project URL** and **anon public key**.
6. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env.local` (and in Netlify env vars).
7. Redeploy. App is now multi-user, multi-device.

## How the share feature works
- Click "Share today's card" on `/tracker`.
- Store action `createShare()` snapshots today's goals + name ("Firstname I.") into `shares` table (or localStorage in local mode).
- Public route `/s/:id` reads via `db.getShare()` and renders the card with a sign-up CTA.
- RLS: `shares` is anon-readable by id; only owner can INSERT/DELETE.

## Real leaderboard (future)
Start with this SQL view and query it from a new `db.getLeaderboard(cat, range)`:
```sql
-- Example: longest current streak in last N days
create or replace view public.leaderboard_streaks as
select p.id, p.name, count(distinct l.date) as active_days
from profiles p
join logs l on l.user_id = p.id
where l.date >= current_date - interval '30 days'
group by p.id, p.name
order by active_days desc
limit 100;
```
(Real streaks need a window function — straightforward once there's user data.)

## Don'ts
- Don't persist from components. Use the store.
- Don't rename activity `id`s.
- Don't block the Home page behind auth.
- Don't exceed 5 goals.
- Don't commit `.env.local` or any anon keys with billing attached.

## Key files when debugging
- Auth flow: `src/lib/auth.js` + `src/lib/supabase.js` + `src/pages/Login.jsx`
- Data reads/writes: `src/lib/db.js`
- Public share page: `src/pages/Share.jsx`
- Home sections: `src/components/ImpactStats.jsx`, `LeaderboardTeaser.jsx`
