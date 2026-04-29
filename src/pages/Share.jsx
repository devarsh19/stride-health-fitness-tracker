import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { db } from '../lib/db'

export default function Share() {
  const { id } = useParams()
  const [share, setShare] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let live = true
    db.getShare(id).then(s => {
      if (!live) return
      if (!s) setStatus('missing')
      else { setShare(s); setStatus('ready') }
    }).catch(() => setStatus('missing'))
    return () => { live = false }
  }, [id])

  if (status === 'loading') {
    return <div className="p-12 text-center text-slate-500">Loading…</div>
  }
  if (status === 'missing' || !share) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="text-5xl mb-3">🌫️</div>
        <h1 className="text-2xl font-bold">This card couldn't be found</h1>
        <p className="text-slate-500 mt-2">The link may have been removed or never existed.</p>
        <Link to="/" className="btn-primary mt-6 inline-flex">Go home</Link>
      </div>
    )
  }

  const snap = share.snapshot
  const date = new Date(snap.date + 'T00:00:00')
  const dateLbl = date.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })
  const done = snap.goals.filter(g => g.done).length

  return (
    <div className="max-w-xl mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-6">
        <Link to="/" className="inline-flex items-center gap-2 font-extrabold text-2xl">
          <img src="/logo.svg" className="w-8 h-8" alt="" />
          <span className="bg-gradient-to-r from-brand-600 to-teal-500 bg-clip-text text-transparent">Stride</span>
        </Link>
      </div>

      <div className="card shadow-md">
        <div className="text-center pb-4 border-b border-slate-100">
          <div className="inline-block px-3 py-1 text-xs font-semibold text-brand-700 bg-brand-100 rounded-full">
            Your Friend {share.display_name}
          </div>
          <h1 className="text-xl font-bold mt-3">just crushed their day on Stride</h1>
          <p className="text-slate-500 text-sm mt-1">{dateLbl}</p>
        </div>

        <div className="flex items-center justify-between mt-4 mb-3">
          <div className="text-sm font-semibold text-slate-600">{done}/{snap.goals.length} done</div>
          <div className="text-sm font-semibold text-slate-600">{snap.kcal} kcal</div>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden mb-5">
          <div className="h-full bg-gradient-to-r from-brand-500 to-teal-500" style={{ width: `${snap.pct}%` }} />
        </div>

        <ul className="space-y-2">
          {snap.goals.map((g, i) => (
            <li key={i} className={`flex items-center justify-between p-3 rounded-xl border
              ${g.done ? 'bg-brand-50 border-brand-200' : 'bg-white border-slate-200'}`}>
              <span className="flex items-center gap-3">
                <span className="text-2xl" aria-hidden>{g.icon || '✨'}</span>
                <span>
                  <span className={`font-semibold block ${g.done ? 'line-through text-slate-500' : ''}`}>{g.label}</span>
                  <span className="text-xs text-slate-500">{g.target} {g.unit}</span>
                </span>
              </span>
              <span className={`text-xl ${g.done ? 'text-brand-600' : 'text-slate-300'}`}>
                {g.done ? '✓' : '○'}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Sign-up CTA */}
      <div className="card mt-6 bg-gradient-to-br from-brand-50 to-teal-50 border-brand-100 text-center">
        <h2 className="text-xl font-bold">Want your own daily card?</h2>
        <p className="text-slate-600 mt-1">Stride is a free daily health & fitness tracker. Set 5 goals, check them off, build a streak.</p>
        <div className="mt-4 flex gap-2 justify-center flex-wrap">
          <Link to="/login" className="btn-primary">Start free</Link>
          <Link to="/" className="btn-outline">Learn more</Link>
        </div>
      </div>

      <p className="text-center text-xs text-slate-400 mt-6">
        Shared via <Link to="/" className="underline">Stride</Link> · Small steps, every day.
      </p>
    </div>
  )
}
