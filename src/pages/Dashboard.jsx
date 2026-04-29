import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { lastNDates, prettyDate } from '../lib/date'
import AdSlot from '../components/AdSlot'
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  LineChart, Line,
} from 'recharts'

const RANGES = [
  { id: '14d', label: '14 days', days: 14, bucket: 'day' },
  { id: '1m',  label: '1 month', days: 30, bucket: 'day' },
  { id: '3m',  label: '3 months', days: 90, bucket: 'week' },
  { id: '6m',  label: '6 months', days: 180, bucket: 'week' },
  { id: '1y',  label: '1 year',  days: 365, bucket: 'month' },
]

function bucketKey(dateStr, bucket) {
  const d = new Date(dateStr + 'T00:00:00')
  if (bucket === 'day') return dateStr
  if (bucket === 'week') {
    const first = new Date(d); first.setDate(d.getDate() - d.getDay())
    return first.toISOString().slice(0, 10)
  }
  // month
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

function bucketLabel(key, bucket) {
  if (bucket === 'day')  return prettyDate(key).split(',')[0]
  if (bucket === 'week') return new Date(key + 'T00:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
  return new Date(key + '-01T00:00:00').toLocaleDateString(undefined, { month: 'short', year: '2-digit' })
}

export default function Dashboard() {
  const { goals, logs } = useStore()
  const [rangeId, setRangeId] = useState('14d')
  const range = RANGES.find(r => r.id === rangeId)

  const days = useMemo(() => lastNDates(range.days), [range.days])

  // Aggregate per bucket
  const data = useMemo(() => {
    const buckets = new Map()
    for (const d of days) {
      const key = bucketKey(d, range.bucket)
      const dayLog = logs[d] || {}
      const done = goals.filter(g => dayLog[g.id]).length
      const kcal = goals.reduce((s, g) => s + (dayLog[g.id] ? g.estCalories : 0), 0)
      const prev = buckets.get(key) || { key, completed: 0, kcal: 0, active: 0, daysInBucket: 0 }
      prev.completed += done
      prev.kcal += kcal
      if (done > 0) prev.active += 1
      prev.daysInBucket += 1
      buckets.set(key, prev)
    }
    return Array.from(buckets.values()).map(b => ({
      ...b,
      label: bucketLabel(b.key, range.bucket),
      pct: goals.length ? Math.round((b.completed / (goals.length * b.daysInBucket)) * 100) : 0,
    }))
  }, [days, logs, goals, range.bucket])

  const totalKcal = data.reduce((s, d) => s + d.kcal, 0)
  const activeDays = data.reduce((s, d) => s + d.active, 0)
  const avgKcal = activeDays ? Math.round(totalKcal / activeDays) : 0
  const avgCompletion = data.length ? Math.round(data.reduce((s, d) => s + d.pct, 0) / data.length) : 0

  // Longest streak within window (day-level)
  let longest = 0, cur = 0
  for (const d of days) {
    if (logs[d] && Object.keys(logs[d]).length > 0) { cur++; longest = Math.max(longest, cur) }
    else cur = 0
  }

  const goalCompletion = goals.map(g => {
    const hits = days.filter(d => (logs[d] || {})[g.id]).length
    return { name: g.label, icon: g.icon, hits, pct: Math.round((hits / days.length) * 100) }
  }).sort((a, b) => b.pct - a.pct)

  if (goals.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold">Nothing to show yet</h1>
        <p className="text-slate-500 mt-2">Set some goals, tick them off — come back here.</p>
        <Link to="/goals" className="btn-primary mt-6 inline-flex">Set up goals</Link>
      </div>
    )
  }

  const stats = [
    { label: 'Avg completion', value: `${avgCompletion}%`, sub: range.label },
    { label: 'Avg calories / active day', value: `${avgKcal}`, sub: 'kcal burned' },
    { label: 'Active days', value: `${activeDays}/${range.days}`, sub: 'you showed up' },
    { label: 'Longest streak', value: `🔥 ${longest}`, sub: `in the last ${range.label}` },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-10">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Dashboard</h1>
          <p className="text-slate-500 mt-1 text-sm">Your progress, at a glance.</p>
        </div>
        <div className="inline-flex flex-wrap gap-1 p-1 bg-slate-100 rounded-xl w-full sm:w-auto">
          {RANGES.map(r => (
            <button key={r.id} onClick={() => setRangeId(r.id)}
              className={`flex-1 sm:flex-none px-3 py-1.5 text-sm font-semibold rounded-lg transition
                ${rangeId === r.id ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-6">
        {stats.map(s => (
          <div key={s.label} className="card p-4 sm:p-6">
            <div className="text-[10px] sm:text-xs uppercase tracking-wide text-slate-500 font-semibold">{s.label}</div>
            <div className="text-2xl sm:text-3xl font-extrabold mt-1 bg-gradient-to-r from-brand-600 to-teal-500 bg-clip-text text-transparent">{s.value}</div>
            <div className="text-xs text-slate-500 mt-1">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="mt-6"><AdSlot slot="dashboard-between" size="leaderboard" /></div>

      <div className="grid lg:grid-cols-2 gap-6 mt-6">
        <div className="card">
          <h3 className="font-semibold mb-4">Goals completed · per {range.bucket}</h3>          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="label" fontSize={11} stroke="#64748b" interval="preserveStartEnd" />
                <YAxis allowDecimals={false} fontSize={11} stroke="#64748b" />
                <Tooltip />
                <Bar dataKey="completed" fill="#10b981" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="font-semibold mb-4">Calories burned · per {range.bucket}</h3>
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="label" fontSize={11} stroke="#64748b" interval="preserveStartEnd" />
                <YAxis fontSize={11} stroke="#64748b" />
                <Tooltip />
                <Line type="monotone" dataKey="kcal" stroke="#14b8a6" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card mt-6">
        <h3 className="font-semibold mb-4">Goal consistency · {range.label}</h3>        <div className="space-y-3">
          {goalCompletion.map(g => (
            <div key={g.name}>
              <div className="flex justify-between text-sm font-medium mb-1">
                <span className="flex items-center gap-2">
                  <span aria-hidden>{g.icon}</span>{g.name}
                </span>
                <span className="text-slate-500">{g.hits}/{days.length} · {g.pct}%</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-brand-500 to-teal-500" style={{ width: `${g.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
