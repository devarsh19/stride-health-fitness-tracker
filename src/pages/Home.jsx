import { Link } from 'react-router-dom'
import QuoteCarousel from '../components/QuoteCarousel'
import AdSlot from '../components/AdSlot'
import ImpactStats from '../components/ImpactStats'
import LeaderboardTeaser from '../components/LeaderboardTeaser'
import { EVENTS } from '../data/events'
import { useStore } from '../store/useStore'

export default function Home() {
  const { user } = useStore()
  const today = new Date(); today.setHours(0, 0, 0, 0)
  const upcomingEvents = EVENTS
    .filter(e => new Date(e.date) >= today)
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 8)
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-16">
      {/* Hero */}
      <section className="grid md:grid-cols-2 gap-8 md:gap-10 items-center">
        <div className="animate-slide-up">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-brand-700 bg-brand-100 rounded-full mb-4">
            Built for consistency, not perfection
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
            Small steps,{' '}
            <span className="bg-gradient-to-r from-brand-600 to-teal-500 bg-clip-text text-transparent">every day.</span>
          </h1>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">
            Your health, on autopilot. Set up to 5 daily goals, check them off, and watch streaks grow —
            because motivation fades, but habits stick.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={user ? '/tracker' : '/login'} className="btn-primary">
              {user ? 'Go to Today' : 'Start free — no credit card'}
            </Link>
            <a href="#how" className="btn-outline">How it works</a>
          </div>
          <div className="mt-6 flex items-center gap-4 text-sm text-slate-500">
            <div className="flex -space-x-2">
              {['🏃','💪','🧘','🚴'].map((e,i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-white border-2 border-white shadow flex items-center justify-center text-lg">{e}</div>
              ))}
            </div>
            <span>Join people building lifelong habits</span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-200 to-teal-200 rounded-3xl blur-3xl opacity-40" />
          <div className="relative card">
            <div className="text-sm text-slate-500 font-medium">Today · Mon</div>
            <h3 className="text-xl font-bold mt-1 mb-4">Your daily card</h3>
            <ul className="space-y-3">
              {[
                ['✅', '30 min brisk walking', '150 kcal'],
                ['✅', '20 push-ups', '8 kcal'],
                ['⭕', '10 min meditation', '10 kcal'],
                ['✅', '8 glasses of water', '—'],
              ].map(([icon, label, kcal]) => (
                <li key={label} className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
                  <span className="flex items-center gap-3"><span className="text-xl">{icon}</span><span className="font-medium">{label}</span></span>
                  <span className="text-xs text-slate-500">{kcal}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 p-3 rounded-lg bg-brand-50 text-brand-700 text-sm font-semibold flex justify-between">
              <span>🔥 3-day streak</span><span>75% complete</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quotes */}
      <section className="mt-20">
        <h2 className="text-2xl font-bold mb-6">Daily dose of motivation</h2>
        <QuoteCarousel />
      </section>

      {/* Impact numbers */}
      <ImpactStats />

      <div className="mt-10"><AdSlot slot="home-below-quotes" size="leaderboard" /></div>

      {/* Leaderboard teaser */}
      <LeaderboardTeaser />

      {/* How it works */}
      <section id="how" className="mt-20">
        <h2 className="text-2xl font-bold mb-6">How Stride works</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { n: '1', t: 'Set your profile', d: 'Tell us a bit about you — name, age, height, weight. We personalize calorie estimates.' },
            { n: '2', t: 'Pick up to 5 goals', d: 'Choose from 30+ activities: walks, push-ups, yoga, water, sleep — mix and match.' },
            { n: '3', t: 'Check off, every day', d: 'One simple card per day. Watch streaks grow and calories add up on your dashboard.' },
          ].map(s => (
            <div key={s.n} className="card">
              <div className="w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center mb-3">{s.n}</div>
              <h3 className="font-bold text-lg">{s.t}</h3>
              <p className="text-slate-600 mt-2">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Events (future release placeholder) */}
      <section className="mt-20">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Upcoming events</h2>
            <p className="text-slate-500 text-sm mt-1">Marathons, meetups & wellness drives. Curated from the web.</p>
          </div>
          <span className="text-xs font-semibold text-brand-700 bg-brand-100 px-3 py-1 rounded-full">Coming soon</span>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {upcomingEvents.length === 0 && (
            <div className="col-span-full card text-center text-slate-500">
              No upcoming events right now — check back soon.
            </div>
          )}
          {upcomingEvents.map(e => (
            <a key={e.id} href={e.url} target="_blank" rel="noreferrer"
               className="card hover:shadow-md hover:-translate-y-0.5 transition block">
              <div className="text-xs font-semibold text-teal-600">{e.type}</div>
              <div className="font-bold mt-1">{e.title}</div>
              <div className="text-sm text-slate-500 mt-2">{e.city}</div>
              <div className="text-sm text-slate-500">{new Date(e.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</div>
            </a>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-20 text-center card bg-gradient-to-br from-brand-50 to-teal-50 border-brand-100">
        <h2 className="text-3xl font-bold">Ready to build the habit?</h2>
        <p className="mt-2 text-slate-600">Takes under a minute. Your future self will thank you.</p>
        <Link to={user ? '/tracker' : '/login'} className="btn-primary mt-6">
          {user ? 'Open Today' : 'Create your profile'}
        </Link>
      </section>

      <footer className="mt-20 pt-8 border-t border-slate-200 text-center text-sm text-slate-500">
        Built with 💚 for daily consistency · Stride © {new Date().getFullYear()}
      </footer>
    </div>
  )
}
