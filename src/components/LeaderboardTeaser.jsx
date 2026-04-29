import { Link } from 'react-router-dom'
import { useStore } from '../store/useStore'

// Dummy top-3 to show shape of the future leaderboard.
const PREVIEW = [
  { rank: 1, name: 'Arjun S.',  streak: 42, kcal: 12840 },
  { rank: 2, name: 'Priya M.',  streak: 35, kcal: 11220 },
  { rank: 3, name: 'Rohit K.',  streak: 28, kcal:  9650 },
]

export default function LeaderboardTeaser() {
  const { user } = useStore()

  return (
    <section className="mt-20 relative">
      <div className="flex items-end justify-between mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold">Leaderboard</h2>
          <p className="text-slate-500 text-sm mt-1">Top performers across streaks, calories and consistency.</p>
        </div>
        <span className="text-xs font-semibold text-brand-700 bg-brand-100 px-3 py-1 rounded-full">Coming soon</span>
      </div>

      <div className="relative">
        <div className={`card ${user ? 'opacity-70' : 'opacity-50'} select-none pointer-events-none`}>
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-3">
            <span>RANK · NAME</span><span>STREAK</span><span>KCAL</span>
          </div>
          <ul className="space-y-3">
            {PREVIEW.map(p => (
              <li key={p.rank} className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
                <span className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center font-bold text-sm">{p.rank}</span>
                  <span className="font-semibold">{p.name}</span>
                </span>
                <span className="font-semibold text-brand-700">🔥 {p.streak}</span>
                <span className="font-semibold text-slate-700">{p.kcal.toLocaleString()}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center bg-white/80 backdrop-blur px-6 py-5 rounded-2xl border border-slate-200 shadow">
            {user ? (
              <>
                <p className="font-semibold">Leaderboard launching soon 🏆</p>
                <p className="text-sm text-slate-500 mt-1">Keep stacking streaks — your rank is being prepared.</p>
                <Link to="/leaderboard" className="btn-primary mt-4">Preview the page</Link>
              </>
            ) : (
              <>
                <p className="font-semibold">Sign up to see the leaderboard</p>
                <p className="text-sm text-slate-500 mt-1">Compete on streaks, calories, and consistency.</p>
                <Link to="/login" className="btn-primary mt-4">Join free</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
