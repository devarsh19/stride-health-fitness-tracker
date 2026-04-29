import { useEffect, lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Profile from './pages/Profile'
import Goals from './pages/Goals'
import Tracker from './pages/Tracker'
import Leaderboard from './pages/Leaderboard'
import Share from './pages/Share'
import { useStore } from './store/useStore'

const Dashboard = lazy(() => import('./pages/Dashboard'))

function Private({ children, needsProfile }) {
  const { user, profile, ready } = useStore()
  const loc = useLocation()
  if (!ready) return <div className="p-12 text-center text-slate-400">Loading…</div>
  if (!user) return <Navigate to="/login" state={{ from: loc }} replace />
  if (needsProfile && !profile) return <Navigate to="/profile" replace />
  return children
}

export default function App() {
  const hydrate = useStore(s => s.hydrate)
  useEffect(() => { hydrate() }, [hydrate])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/s/:id" element={<Share />} />
          <Route path="/profile" element={<Private><Profile /></Private>} />
          <Route path="/goals" element={<Private needsProfile><Goals /></Private>} />
          <Route path="/tracker" element={<Private needsProfile><Tracker /></Private>} />
          <Route path="/dashboard" element={<Private needsProfile><Suspense fallback={<div className="p-10 text-center text-slate-500">Loading…</div>}><Dashboard /></Suspense></Private>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}
