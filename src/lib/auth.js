// Hybrid auth. Supabase when configured, local fallback when not.
// Same async API either way so the store doesn't care which mode is live.
import { supabase, hasSupabase } from './supabase'
import { storage as localKV } from './storage-local'

const CURRENT = 'currentUserId'
const USERS   = 'users'

const uid = () => 'u_' + Math.random().toString(36).slice(2, 10)

// ---------- LOCAL -------------------------------------------------
const localAuth = {
  async signInWithEmail(email, name) {
    const users = localKV.getGlobal(USERS, [])
    let u = users.find(x => x.email?.toLowerCase() === email.toLowerCase())
    if (!u) {
      u = { id: uid(), email, name: name || email.split('@')[0], provider: 'local', createdAt: Date.now() }
      users.push(u); localKV.setGlobal(USERS, users)
    }
    localKV.setGlobal(CURRENT, u.id)
    return u
  },
  async signInAsGuest() {
    const u = { id: uid(), email: null, name: 'Guest', provider: 'guest', createdAt: Date.now() }
    const users = localKV.getGlobal(USERS, [])
    users.push(u); localKV.setGlobal(USERS, users); localKV.setGlobal(CURRENT, u.id)
    return u
  },
  async signInWithGoogle() { return this.signInAsGuest() }, // local-only fallback
  async signOut() { localKV.setGlobal(CURRENT, null) },
  async getCurrent() {
    const id = localKV.getGlobal(CURRENT, null); if (!id) return null
    const users = localKV.getGlobal(USERS, [])
    return users.find(u => u.id === id) || null
  },
  onAuthChange() { return () => {} },
}

// ---------- SUPABASE ---------------------------------------------
const toUser = (session) => {
  if (!session?.user) return null
  const u = session.user
  return {
    id: u.id,
    email: u.email,
    name: u.user_metadata?.name || u.email?.split('@')[0] || 'You',
    provider: u.app_metadata?.provider || 'email',
    createdAt: u.created_at ? new Date(u.created_at).getTime() : Date.now(),
  }
}

const supaAuth = {
  async signInWithEmail(email, name) {
    // Magic-link style (passwordless). Easiest UX on free tier.
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { data: { name } },
    })
    if (error) throw error
    return { pending: true, email } // UI should show "check your email"
  },
  async signInAsGuest() {
    // Supabase has anonymous sign-ins (project setting). If disabled, fall back to local guest.
    try {
      const { data, error } = await supabase.auth.signInAnonymously()
      if (error) throw error
      return toUser(data.session)
    } catch {
      return localAuth.signInAsGuest()
    }
  },
  async signInWithGoogle() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin + '/tracker' },
    })
    if (error) throw error
    return { pending: true } // browser redirects away
  },
  async signOut() { await supabase.auth.signOut() },
  async getCurrent() {
    const { data } = await supabase.auth.getSession()
    return toUser(data.session)
  },
  onAuthChange(cb) {
    const { data } = supabase.auth.onAuthStateChange((_e, session) => cb(toUser(session)))
    return () => data.subscription.unsubscribe()
  },
}

export const auth = hasSupabase ? supaAuth : localAuth
export const authMode = hasSupabase ? 'supabase' : 'local'
