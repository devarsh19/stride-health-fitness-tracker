---
inclusion: always
---
# Stride — Data Model

Data is per-user. In **local mode** it's `localStorage` keyed by a synthetic user id. In **Supabase mode** it's Postgres with RLS so `user_id = auth.uid()`.

## Tables (Supabase)

### `profiles`
| column | type | notes |
|---|---|---|
| id | uuid (PK) | == `auth.users.id` |
| name | text | required |
| age | int | 1–120 |
| gender | text | male \| female \| other \| prefer-not |
| weight | numeric(5,1) | kg |
| height | int | cm |
| created_at / updated_at | timestamptz | auto |

### `goals`
| column | type | notes |
|---|---|---|
| id | uuid (PK) | generated |
| user_id | uuid FK → auth.users | |
| activity_id | text | FK (logical) to `data/activities.js` |
| label | text | snapshot |
| icon | text | emoji snapshot |
| target | int | >0 |
| unit | text | 'min' \| 'reps' \| ... |
| est_calories | int | snapshot at creation |

**Hard limit:** 5 rows per user_id (enforced by trigger).

### `logs`
Composite PK `(user_id, date, goal_id)`. Upsert.

| column | type | |
|---|---|---|
| user_id | uuid FK | |
| date | date | `YYYY-MM-DD` |
| goal_id | uuid FK → goals | |
| done | boolean | |

### `shares`
Public-readable snapshots of a daily card.

| column | type | notes |
|---|---|---|
| id | text PK | short slug `sh_xxxx` |
| user_id | uuid FK | |
| date | date | |
| display_name | text | "Firstname I." (snapshot, no PII beyond first name + initial) |
| snapshot | jsonb | `{ date, goals:[{label,icon,target,unit,estCalories,done}], kcal, pct }` |

### `stats_public` (view)
Aggregated counters for the Home page. Anon-readable.

## Row Level Security
- `profiles`, `goals`, `logs`: owner-only (auth.uid() = user_id)
- `shares`: anyone can SELECT; only owner INSERT/DELETE
- `stats_public`: view — respects underlying table RLS via Postgres `security_invoker`

## Local-mode shape
Mirrors the above, per-user-scoped:
- `profile`: `{ name, age, gender, weight, height, updatedAt }`
- `goals`: `Array<{ id, activityId, label, icon, target, unit, estCalories }>` (≤5)
- `logs`: `{ [date: 'YYYY-MM-DD']: { [goalId]: true } }`
- Global: `users: User[]`, `currentUserId: string`, `shares: { [id]: ShareRecord }`

## Derived (not persisted)
- **Today completion %** = done / total
- **Daily kcal** = sum of `estCalories` where done
- **Streak** = consecutive days (ending today) with at least one done
- **Ranges** (Dashboard): 14d / 1m (day bucket) · 3m / 6m (week bucket) · 1y (month bucket)

## Migrations
- Local mode: bump prefix `stride:v1` → `v2`; write a migrator in `lib/storage-local.js`.
- Supabase: prefer new columns over renames. Additive changes first; clean up later.
- Never rename activity `id`s.
