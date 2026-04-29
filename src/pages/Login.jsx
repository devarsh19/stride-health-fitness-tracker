import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { hasSupabase } from '../lib/supabase'

export default function Login() {
  const { signInEmail, signInGoogle, signInGuest } = useStore()
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [status, setStatus] = useState(null) // 'sent' | 'error' | null
  const [busy, setBusy] = useState(false)

  const afterLocal = () => nav('/profile')

  const onEmail = async () => {
    setBusy(true); setStatus(null)
    try {
      const res = await signInEmail(email, name)
      if (res?.pending) setStatus('sent')
      else afterLocal()
    } catch (e) { console.error(e); setStatus('error') }
    finally { setBusy(false) }
  }
  const onGoogle = async () => {
    setBusy(true)
    try { await signInGoogle() } catch (e) { console.error(e); setStatus('error') }
    finally { setBusy(false) }
  }
  const onGuest = async () => { await signInGuest(); afterLocal() }

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="card">
        <div className="text-center mb-6">
          <img src="/logo.svg" className="w-14 h-14 mx-auto" alt="" />
          <h1 className="text-2xl font-bold mt-3">Welcome to Stride</h1>
          <p className="text-slate-500 text-sm mt-1">Sign in to start tracking your daily wins.</p>
        </div>

        {status === 'sent' && (
          <div className="mb-4 p-3 rounded-lg bg-brand-50 text-brand-800 text-sm">
            ✉️ Check your inbox — we sent a magic sign-in link to <strong>{email}</strong>.
          </div>
        )}
        {status === 'error' && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-sm">
            Something went wrong. Please try again.
          </div>
        )}

        <button onClick={onGoogle} disabled={busy}
          className="w-full btn bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 mb-3 disabled:opacity-60">
          <svg className="w-5 h-5 mr-2" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          </svg>
          Continue with Google
        </button>
        {!hasSupabase && (
          <p className="text-xs text-slate-400 text-center -mt-1 mb-4">
            (Google sign-in activates when Supabase is connected — uses guest mode locally.)
          </p>
        )}

        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200" /></div>
          <div className="relative flex justify-center"><span className="bg-white px-3 text-xs text-slate-400">OR</span></div>
        </div>

        <label className="label">Name</label>
        <input className="input mb-3" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" />
        <label className="label">Email</label>
        <input className="input mb-4" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
        <button onClick={onEmail} disabled={!email || busy}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed">
          {hasSupabase ? 'Send magic link' : 'Continue with email'}
        </button>

        <button onClick={onGuest} className="btn-ghost w-full mt-2 text-sm">
          Skip — try as guest
        </button>
      </div>
    </div>
  )
}
