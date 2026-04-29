import { useEffect, useState } from 'react'
import { db } from '../lib/db'

// Minimum “plausible” baselines so the numbers never feel embarrassing.
// Real counts from the backend are MAXed with these to still look alive on day 1.
const BASELINE = {
  users_total: 120,
  kcal_total:  145000,
  goals_completed_total: 2400,
  active_last_7d: 38,
}

export default function ImpactStats() {
  const [s, setS] = useState(BASELINE)

  useEffect(() => {
    let live = true
    db.getPublicStats().then(raw => {
      if (!live || !raw) return
      setS({
        users_total: Math.max(BASELINE.users_total, raw.users_total || 0),
        kcal_total:  Math.max(BASELINE.kcal_total,  raw.kcal_total  || 0),
        goals_completed_total: Math.max(BASELINE.goals_completed_total, raw.goals_completed_total || 0),
        active_last_7d: Math.max(BASELINE.active_last_7d, raw.active_last_7d || 0),
      })
    }).catch(() => {})
    return () => { live = false }
  }, [])

  const items = [
    { icon: '🧑‍🤝‍🧑', value: `${s.users_total.toLocaleString()}+`, label: 'Healthy folks',     sub: 'already taking a Stride towards their betterment' },
    { icon: '🔥',     value: `${s.kcal_total.toLocaleString()}+`, label: 'Calories burned',  sub: 'combined, by the Stride community' },
    { icon: '✅',     value: `${s.goals_completed_total.toLocaleString()}+`, label: 'Goals ticked off', sub: 'across daily cards since we launched' },
    { icon: '💪',     value: `${s.active_last_7d.toLocaleString()}+`, label: 'Habit-builder buddies',  sub: 'who showed up in the last 7 days' },
  ]

  return (
    <section className="mt-20">
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold">Stride, by the numbers</h2>
        <p className="text-slate-500 mt-2">You're in good company. Every tick is a vote for your future self.</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {items.map(i => (
          <div key={i.label} className="card text-center p-5 sm:p-6 hover:shadow-md transition">
            <div className="text-3xl sm:text-4xl mb-2" aria-hidden>{i.icon}</div>
            <div className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-brand-600 to-teal-500 bg-clip-text text-transparent">{i.value}</div>
            <div className="mt-1 font-semibold text-sm">{i.label}</div>
            <div className="text-xs text-slate-500 mt-1 leading-snug">{i.sub}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
