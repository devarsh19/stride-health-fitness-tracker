import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { ACTIVITIES, ACTIVITY_MAP, caloriesFor, iconFor } from '../data/activities'

export default function Goals() {
  const { profile, goals, addGoal, removeGoal } = useStore()
  const nav = useNavigate()
  const [activityId, setActivityId] = useState('')
  const [target, setTarget] = useState('')

  const activity = ACTIVITY_MAP[activityId]
  const categories = useMemo(() => {
    const map = {}
    ACTIVITIES.forEach(a => { (map[a.category] ||= []).push(a) })
    return map
  }, [])

  const onSelect = (e) => {
    const id = e.target.value
    setActivityId(id)
    setTarget(id ? String(ACTIVITY_MAP[id].defaultTarget) : '')
  }

  const onAdd = () => {
    if (!activity || !target) return
    const t = Number(target)
    addGoal({
      activityId,
      target: t,
      unit: activity.unit,
      label: activity.label,
      icon: activity.icon,
      estCalories: caloriesFor(activityId, t, profile?.weight || 70),
    })
    setActivityId(''); setTarget('')
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold">Your goals</h1>
          <p className="text-slate-500 mt-1">Pick up to 5 daily habits. Keep it achievable — consistency beats intensity.</p>
        </div>
        <span className="text-sm font-semibold text-slate-500">{goals.length}/5</span>
      </div>

      {goals.length < 5 && (
        <div className="card mt-6">
          <h3 className="font-semibold mb-3">Add a goal</h3>
          <div className="grid sm:grid-cols-[1fr_120px_auto] gap-3">
            <select className="input" value={activityId} onChange={onSelect}>
              <option value="">Choose activity…</option>
              {Object.entries(categories).map(([cat, items]) => (
                <optgroup key={cat} label={cat}>
                  {items.map(a => <option key={a.id} value={a.id}>{a.icon} {a.label}</option>)}
                </optgroup>
              ))}
            </select>
            <div className="relative">
              <input className="input pr-14" type="number" min="1" placeholder="Target"
                value={target} onChange={e => setTarget(e.target.value)} disabled={!activity} />
              {activity && <span className="absolute right-3 top-2.5 text-sm text-slate-400">{activity.unit}</span>}
            </div>
            <button onClick={onAdd} disabled={!activity || !target} className="btn-primary disabled:opacity-50">
              Add goal
            </button>
          </div>
          {activity && target && (
            <p className="text-sm text-slate-500 mt-3">
              Estimated <span className="font-semibold text-brand-700">{caloriesFor(activityId, Number(target), profile?.weight || 70)} kcal</span> per completion.
            </p>
          )}
        </div>
      )}

      <div className="mt-6 space-y-3">
        {goals.length === 0 && (
          <div className="card text-center text-slate-500">No goals yet. Add your first one above.</div>
        )}
        {goals.map(g => (
          <div key={g.id} className="card flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl" aria-hidden>{g.icon || iconFor(g.activityId)}</span>
              <div>
                <div className="font-semibold">{g.label}</div>
                <div className="text-sm text-slate-500">{g.target} {g.unit} · ~{g.estCalories} kcal</div>
              </div>
            </div>
            <button onClick={() => removeGoal(g.id)} className="text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg text-sm font-medium">
              Remove
            </button>
          </div>
        ))}
      </div>

      {goals.length > 0 && (
        <div className="mt-8 flex gap-3">
          <button onClick={() => nav('/tracker')} className="btn-primary">Go to Today</button>
          <button onClick={() => nav('/dashboard')} className="btn-outline">View Dashboard</button>
        </div>
      )}
    </div>
  )
}
