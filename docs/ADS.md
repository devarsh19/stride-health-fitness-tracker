# Enabling Ads

Stride ships with ad slots already placed on Home and Dashboard. They're **off by default** — no layout impact, no requests, no placeholders shown in production.

## Quick facts
- Component: `src/components/AdSlot.jsx`
- Ad provider: AdSense-ready (drop-in); swap for any other network.
- Current slots:
  - `home-below-quotes`  — leaderboard, Home page, under the quote carousel
  - `dashboard-between`  — leaderboard, Dashboard, between stats and charts

## How to turn ads on

1. **Get a publisher account** (e.g. Google AdSense) and your client ID (`ca-pub-XXXXXXXXXXX`).
2. Add env vars on Netlify → Site settings → Environment variables:
   ```
   VITE_ADS_ENABLED=true
   VITE_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXX
   ```
3. In `index.html`, add the AdSense loader script (inside `<head>`):
   ```html
   <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXX" crossorigin="anonymous"></script>
   ```
4. In `src/components/AdSlot.jsx`, uncomment the `adsbygoogle.push({})` line inside `useEffect`.
5. Create ad units in the AdSense dashboard; use their slot IDs as the `slot` prop (or keep names and map them server-side).
6. Redeploy. Dev builds still show dashed placeholders so you can see layout.

## Adding a new slot
```jsx
import AdSlot from '../components/AdSlot'
<AdSlot slot="tracker-top" size="banner" />
```
Supported sizes: `leaderboard` (728×90), `rectangle` (336×280), `banner` (320×50).

## Rules / good taste
- **Never** block the daily tracker card or the primary CTA with ads.
- Keep ads out of the sign-up and profile flows (friction kills conversion).
- Only place ads where they don't disrupt the completion-check interaction.
- Respect users: no pop-ups, no interstitials, no auto-playing video.
