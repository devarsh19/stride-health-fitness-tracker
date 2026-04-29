import { Link } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { todayKey, prettyDate, lastNDates } from '../lib/date'
import { iconFor } from '../data/activities'
import ShareButton from '../components/ShareButton'

export default function Tracker() {
  const { goals, logs, toggleGoal, profile } = useStore()
  const today = todayKey()
  const todayLog = logs[today] || {}
  const done = goals.filter(g => todayLog[g.id]).length
  const pct = goals.length ? Math.round((done / goals.length) * 100) : 0
  const kcal = goals.reduce((sum, g) => sum + (todayLog[g.id] ? g.estCalories : 0), 0)

  // streak: consecutive days (ending today) where at least one goal was done
  const streak = (() => {
    let s = 0
    const days = lastNDates(365).reverse() // newest first
    for (const d of days) {
      if (logs[d] && Object.keys(logs[d]).length > 0) s++; else break
    }
    return s
  })()

  if (goals.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold">No goals yet</h1>
        <p className="text-slate-500 mt-2">Add a few goals to get your daily card.</p>
        <Link to="/goals" className="btn-primary mt-6 inline-flex">Set up goals</Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-sm text-slate-500 font-medium">{prettyDate(today)}</div>
          <h1 className="text-3xl font-bold mt-1">
            Hey {profile?.name?.split(' ')[0] || 'there'} 👋
          </h1>
          <p className="text-slate-500 mt-1">Check off what you did. One card, one day, one habit at a time.</p>
        </div>
        <div className="text-right">
          <div className="text-xs font-semibold text-slate-500">STREAK</div>
          <div className="text-2xl font-extrabold text-brand-700">🔥 {streak}</div>
        </div>
      </div>

      {/* Daily card */}
      <div className="card mt-6 animate-slide-up">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Today's goals</h2>
          <div className="text-sm font-semibold text-slate-600">{done}/{goals.length} done · {kcal} kcal</div>
        </div>

        <div className="h-2 bg-slate-100 rounded-full overflow-hidden mb-5">
          <div className="h-full bg-gradient-to-r from-brand-500 to-teal-500 transition-all duration-500"
               style={{ width: `${pct}%` }} />
        </div>

        <ul className="space-y-2">
          {goals.map(g => {
            const checked = !!todayLog[g.id]
            return (
              <li key={g.id}>
                <button onClick={() => toggleGoal(g.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border transition text-left
                    ${checked ? 'bg-brand-50 border-brand-200' : 'bg-white border-slate-200 hover:border-slate-300'}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition
                      ${checked ? 'bg-brand-600 border-brand-600' : 'border-slate-300'}`}>
                      {checked && <svg className="w-4 h-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>}
                    </div>
                    <span className="text-2xl" aria-hidden>{g.icon || iconFor(g.activityId)}</span>
                    <div>
                      <div className={`font-semibold ${checked ? 'line-through text-slate-500' : ''}`}>{g.label}</div>
                      <div className="text-xs text-slate-500">{g.target} {g.unit}</div>
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-slate-500">{g.estCalories} kcal</div>
                </button>
              </li>
            )
          })}
        </ul>

        {pct === 100 && (
          <div className="mt-5 p-4 bg-gradient-to-r from-brand-500 to-teal-500 text-white rounded-xl text-center font-semibold">
            🎉 All done today. Proud of you.
          </div>
        )}

        <div className="mt-5 pt-5 border-t border-slate-100">
          <ShareButton />
        </div>
      </div>

      <div className="mt-6 text-center">
        <Link to="/dashboard" className="btn-outline">See your progress →</Link>
      </div>
    </div>
  )
}
