---
inclusion: always
---
# Stride — Product Overview

**Stride** is a personal daily health & fitness tracker designed to solve the motivation-vs-habit problem: by providing a lightweight, accountable daily check-in, it helps users stay consistent even when motivation fades.

## Vision
"Small steps, every day. Your health, on autopilot."

## Target user
- Primary: the owner (personal use).
- Secondary: extensible to N users without rearchitecting.

## Core flow
1. User lands on a public **Home page** (no login needed) → sees hero, quotes carousel, events, CTAs.
2. **Sign in** (local email, guest, or Google — Google is a stub today, planned).
3. Completes **Profile**: name, age (not DOB), gender, weight (kg), height (cm).
4. Sets up to **5 daily goals** from a curated dropdown catalog.
5. Each day sees **one daily card** listing all goals with check-offs.
6. Reviews progress in a **Dashboard** (completion %, avg kcal/day, streaks, per-goal consistency).

## Constraints / non-negotiables
- Max **5 active goals** per user — keep focus.
- Age is captured as a **number**, not DOB.
- Activities must come from a **dropdown**, not free-text, so calories can be estimated.
- Home must work **without login** and encourage sign-up.
- Data must be **per-user scoped** so multi-user on one browser still works.
- Must deploy to a **free host** (Netlify) — no server required today.

## Tone & brand
- Encouraging, not pushy. Celebrates small wins.
- Colors: brand green (#10b981) → teal (#14b8a6) gradient.
- Typography: Inter. Rounded corners, soft shadows, generous whitespace.
- Voice: second-person, warm, concise. Emojis sparingly (🔥 streaks, 💪, 🎉).
