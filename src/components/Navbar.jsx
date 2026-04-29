import { useState } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { useStore } from '../store/useStore'

export default function Navbar() {
  const { user, profile, signOut } = useStore()
  const nav = useNavigate()
  const [open, setOpen] = useState(false)

  const linkCls = ({ isActive }) =>
    `px-3 py-2 text-sm font-medium rounded-md transition ${isActive ? 'text-brand-700 bg-brand-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`
  const close = () => setOpen(false)
  const doSignOut = () => { close(); signOut(); nav('/') }

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" onClick={close} className="flex items-center gap-2 font-extrabold text-xl">
          <img src="/logo.svg" alt="Stride" className="w-8 h-8" />
          <span className="bg-gradient-to-r from-brand-600 to-teal-500 bg-clip-text text-transparent">Stride</span>
        </Link>

        {/* Desktop nav */}
        {user ? (
          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="/tracker" className={linkCls}>Today</NavLink>
            <NavLink to="/goals" className={linkCls}>Goals</NavLink>
            <NavLink to="/dashboard" className={linkCls}>Dashboard</NavLink>
            <NavLink to="/leaderboard" className={linkCls}>Leaderboard</NavLink>
            <NavLink to="/profile" className={linkCls}>Profile</NavLink>
            <button onClick={doSignOut} className="btn-ghost ml-2 text-sm">Sign out</button>
            <div className="ml-2 w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-teal-500 text-white font-bold flex items-center justify-center">
              {(profile?.name || user.name || 'U')[0].toUpperCase()}
            </div>
          </nav>
        ) : (
          <nav className="hidden md:flex items-center gap-2">
            <Link to="/login" className="btn-ghost text-sm">Sign in</Link>
            <Link to="/login" className="btn-primary text-sm">Get started</Link>
          </nav>
        )}

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 -mr-2 rounded-md hover:bg-slate-100"
          onClick={() => setOpen(v => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>}
          </svg>
        </button>
      </div>

      {/* Mobile sheet */}
      {open && (
        <nav className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {user ? (
            <>
              <NavLink onClick={close} to="/tracker" className={linkCls + ' block'}>Today</NavLink>
              <NavLink onClick={close} to="/goals" className={linkCls + ' block'}>Goals</NavLink>
              <NavLink onClick={close} to="/dashboard" className={linkCls + ' block'}>Dashboard</NavLink>
              <NavLink onClick={close} to="/leaderboard" className={linkCls + ' block'}>Leaderboard</NavLink>
              <NavLink onClick={close} to="/profile" className={linkCls + ' block'}>Profile</NavLink>
              <button onClick={doSignOut} className="btn-ghost w-full justify-start text-sm">Sign out</button>
            </>
          ) : (
            <>
              <Link onClick={close} to="/login" className="btn-ghost w-full justify-start text-sm">Sign in</Link>
              <Link onClick={close} to="/login" className="btn-primary w-full text-sm">Get started</Link>
            </>
          )}
        </nav>
      )}
    </header>
  )
}
