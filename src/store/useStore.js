import { create } from 'zustand'
import { auth } from '../lib/auth'
import { db } from '../lib/db'
import { todayKey } from '../lib/date'

export const useStore = create((set, get) => ({
  user: null,
  profile: null,
  goals: [],
  logs: {},
  ready: false,
  _unsub: null,

  async hydrate() {
    // Wire up auth listener once
    if (!get()._unsub) {
      const unsub = auth.onAuthChange(async (u) => {
        if (!u) { set({ user: null, profile: null, goals: [], logs: {}, ready: true }); return }
        await get()._loadFor(u)
      })
      set({ _unsub: unsub })
    }
    const u = await auth.getCurrent()
    if (!u) { set({ user: null, ready: true }); return }
    await get()._loadFor(u)
  },

  async _loadFor(u) {
    set({ user: u })
    try {
      const [profile, goals, logs] = await Promise.all([
        db.getProfile(u.id), db.getGoals(u.id), db.getLogs(u.id),
      ])
      set({ profile, goals, logs, ready: true })
    } catch (e) {
      console.error('hydrate error', e)
      set({ ready: true })
    }
  },

  async signInEmail(email, name) {
    const res = await auth.signInWithEmail(email, name)
    if (res?.pending) return res          // magic-link sent; UI handles
    await get().hydrate(); return res
  },
  async signInGuest() { await auth.signInAsGuest(); await get().hydrate() },
  async signInGoogle() { return auth.signInWithGoogle() }, // redirect flow
  async signOut()     { await auth.signOut(); await get().hydrate() },

  async saveProfile(p) {
    const { user } = get(); if (!user) return
    await db.saveProfile(user.id, p)
    set({ profile: { ...p, updatedAt: Date.now() } })
  },

  async addGoal(goal) {
    const { user, goals } = get(); if (!user) return
    if (goals.length >= 5) return
    const next = await db.addGoal(user.id, goal)
    set({ goals: next })
  },
  async removeGoal(id) {
    const { user } = get(); if (!user) return
    const next = await db.removeGoal(user.id, id)
    set({ goals: next })
  },

  async toggleGoal(goalId, dateKey = todayKey()) {
    const { user } = get(); if (!user) return
    const next = await db.toggleLog(user.id, goalId, dateKey)
    set({ logs: next })
  },

  async createShare() {
    const { user, profile, goals, logs } = get(); if (!user) return null
    const date = todayKey()
    const dayLog = logs[date] || {}
    const snap = {
      date,
      goals: goals.map(g => ({ label: g.label, icon: g.icon, target: g.target, unit: g.unit, estCalories: g.estCalories, done: !!dayLog[g.id] })),
      kcal: goals.reduce((s, g) => s + (dayLog[g.id] ? g.estCalories : 0), 0),
      pct: goals.length ? Math.round((goals.filter(g => dayLog[g.id]).length / goals.length) * 100) : 0,
    }
    const first = (profile?.name || user.name || 'Friend').trim().split(/\s+/)
    const display = first.length > 1
      ? `${first[0]} ${first[first.length - 1][0]}.`
      : first[0]
    const res = await db.createShare(user.id, snap, display)
    return res
  },
}))
