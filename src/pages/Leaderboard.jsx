import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../store/useStore'

const CATS = [
  { id: 'streak',  label: 'Longest Streak' },
  { id: 'kcal',    label: 'Calories Burned' },
  { id: 'consist', label: 'Consistency %' },
]
const RANGES = [
  { id: 'daily',  label: 'Today' },
  { id: '14d',    label: '14 days' },
  { id: '1m',     label: '1 month' },
  { id: 'alltime',label: 'All time' },
]

// Dummy data shape for preview. Will be replaced by a Supabase view query.
const MOCK = [
  { rank: 1,  name: 'Arjun S.',   streak: 42, kcal: 12840, pct: 96 },
  { rank: 2,  name: 'Priya M.',   streak: 35, kcal: 11220, pct: 94 },
  { rank: 3,  name: 'Rohit K.',   streak: 28, kcal:  9650, pct: 91 },
  { rank: 4,  name: 'Neha R.',    streak: 24, kcal:  8410, pct: 88 },
  { rank: 5,  name: 'Vivek D.',   streak: 22, kcal:  7900, pct: 86 },
  { rank: 6,  name: 'Ankita J.',  streak: 19, kcal:  7230, pct: 83 },
  { rank: 7,  name: 'Siddh M.',   streak: 17, kcal:  6780, pct: 81 },
  { rank: 8,  name: 'Kavya N.',   streak: 15, kcal:  6120, pct: 78 },
  { rank: 9,  name: 'Dev I.',     streak: 14, kcal:  5850, pct: 76 },
  { rank: 10, name: 'Riya P.',    streak: 12, kcal:  5400, pct: 74 },
]

export default function Leaderboard() {
  const { user } = useStore()
  const [cat, setCat] = useState('streak')
  const [range, setRange] = useState('14d')

  const valueFor = (p) => cat === 'streak' ? `🔥 ${p.streak}` : cat === 'kcal' ? `${p.kcal.toLocaleString()} kcal` : `${p.pct}%`

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Leaderboard</h1>
          <p className="text-slate-500 mt-1 text-sm">See where you stand. Grow by competing with yourself first.</p>
        </div>
        <span className="text-xs font-semibold text-brand-700 bg-brand-100 px-3 py-1 rounded-full">Coming soon</span>
      </div>

      {/* Filters */}
      <div className="card mt-6 space-y-3">
        <div className="flex flex-wrap gap-2">
          {CATS.map(c => (
            <button key={c.id} onClick={() => setCat(c.id)}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition
                ${cat === c.id ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
              {c.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {RANGES.map(r => (
            <button key={r.id} onClick={() => setRange(r.id)}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition
                ${range === r.id ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Preview table */}
      <div className="relative mt-6">
        <div className={`card ${user ? 'opacity-60' : 'opacity-40'} select-none pointer-events-none`}>
          <div className="grid grid-cols-[60px_1fr_auto] gap-3 text-xs font-semibold text-slate-500 mb-3 px-2">
            <span>RANK</span><span>NAME</span><span>{CATS.find(c => c.id === cat).label}</span>
          </div>
          <ul className="space-y-2">
            {MOCK.map(p => (
              <li key={p.rank} className={`grid grid-cols-[60px_1fr_auto] gap-3 items-center p-3 rounded-lg
                ${p.rank <= 3 ? 'bg-gradient-to-r from-brand-50 to-teal-50' : 'bg-slate-50'}`}>
                <span className="font-bold">
                  {p.rank === 1 ? '🥇' : p.rank === 2 ? '🥈' : p.rank === 3 ? '🥉' : `#${p.rank}`}
                </span>
                <span className="font-semibold">{p.name}</span>
                <span className="font-semibold text-brand-700">{valueFor(p)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center bg-white/90 backdrop-blur px-6 py-6 rounded-2xl border border-slate-200 shadow max-w-sm mx-4">
            <div className="text-3xl mb-2">🏆</div>
            <h3 className="font-bold text-lg">Leaderboard is launching soon</h3>
            {user ? (
              <p className="text-sm text-slate-500 mt-1">Keep stacking streaks. Rankings are computed weekly — your rank is being prepared.</p>
            ) : (
              <>
                <p className="text-sm text-slate-500 mt-1">Sign up to claim your spot and compete with the community.</p>
                <Link to="/login" className="btn-primary mt-4">Join free</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
