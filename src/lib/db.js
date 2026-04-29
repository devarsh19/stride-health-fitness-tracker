// Hybrid data store for profile, goals, logs, shares, and public stats.
// Same async API whether we're on Supabase or localStorage.
import { supabase, hasSupabase } from './supabase'
import { storage as localKV } from './storage-local'

const shortId = () => 'sh_' + Math.random().toString(36).slice(2, 8)

// ================================================================
// LOCAL MODE
// ================================================================
const local = {
  async getProfile(userId)            { return localKV.get(userId, 'profile', null) },
  async saveProfile(userId, p)        { localKV.set(userId, 'profile', { ...p, updatedAt: Date.now() }) },
  async getGoals(userId)              { return localKV.get(userId, 'goals', []) },
  async addGoal(userId, goal) {
    const list = localKV.get(userId, 'goals', [])
    if (list.length >= 5) throw new Error('Max 5 goals')
    const next = [...list, { ...goal, id: 'g_' + Math.random().toString(36).slice(2, 8) }]
    localKV.set(userId, 'goals', next); return next
  },
  async removeGoal(userId, goalId) {
    const next = localKV.get(userId, 'goals', []).filter(g => g.id !== goalId)
    localKV.set(userId, 'goals', next); return next
  },
  async getLogs(userId)               { return localKV.get(userId, 'logs', {}) },
  async toggleLog(userId, goalId, dateKey) {
    const logs = localKV.get(userId, 'logs', {})
    const day = { ...(logs[dateKey] || {}) }
    day[goalId] = !day[goalId]
    if (!day[goalId]) delete day[goalId]
    const next = { ...logs, [dateKey]: day }
    if (Object.keys(day).length === 0) delete next[dateKey]
    localKV.set(userId, 'logs', next); return next
  },
  async createShare(userId, snapshot, displayName) {
    const id = shortId()
    const record = { id, user_id: userId, date: snapshot.date, display_name: displayName, snapshot, created_at: Date.now() }
    const all = localKV.getGlobal('shares', {}); all[id] = record; localKV.setGlobal('shares', all)
    return record
  },
  async getShare(id) {
    const all = localKV.getGlobal('shares', {}); return all[id] || null
  },
  async getPublicStats() {
    // Estimate from local data so dev preview shows something meaningful.
    const users = localKV.getGlobal('users', [])
    return { users_total: users.length, active_last_7d: 0, kcal_total: 0, goals_completed_total: 0 }
  },
}

// ================================================================
// SUPABASE MODE
// ================================================================
const supa = {
  async getProfile(userId) {
    const { data } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle()
    if (!data) return null
    return { name: data.name, age: data.age, gender: data.gender, weight: Number(data.weight), height: data.height, updatedAt: new Date(data.updated_at).getTime() }
  },
  async saveProfile(userId, p) {
    const row = { id: userId, name: p.name, age: p.age, gender: p.gender, weight: p.weight, height: p.height }
    const { error } = await supabase.from('profiles').upsert(row)
    if (error) throw error
  },
  async getGoals(userId) {
    const { data, error } = await supabase.from('goals').select('*').eq('user_id', userId).order('created_at')
    if (error) throw error
    return (data || []).map(g => ({
      id: g.id, activityId: g.activity_id, label: g.label, icon: g.icon,
      target: g.target, unit: g.unit, estCalories: g.est_calories,
    }))
  },
  async addGoal(userId, goal) {
    const row = {
      user_id: userId, activity_id: goal.activityId, label: goal.label, icon: goal.icon || null,
      target: goal.target, unit: goal.unit, est_calories: goal.estCalories,
    }
    const { error } = await supabase.from('goals').insert(row)
    if (error) throw error
    return this.getGoals(userId)
  },
  async removeGoal(userId, goalId) {
    const { error } = await supabase.from('goals').delete().eq('id', goalId).eq('user_id', userId)
    if (error) throw error
    return this.getGoals(userId)
  },
  async getLogs(userId) {
    // Pull last 400 days to cover 1-year dashboard window with margin.
    const from = new Date(); from.setDate(from.getDate() - 400)
    const { data, error } = await supabase
      .from('logs').select('date,goal_id,done')
      .eq('user_id', userId).gte('date', from.toISOString().slice(0, 10))
    if (error) throw error
    const out = {}
    for (const r of (data || [])) {
      if (!r.done) continue
      const key = r.date
      ;(out[key] ||= {})[r.goal_id] = true
    }
    return out
  },
  async toggleLog(userId, goalId, dateKey) {
    const { data: existing } = await supabase
      .from('logs').select('done').eq('user_id', userId).eq('date', dateKey).eq('goal_id', goalId).maybeSingle()
    if (existing) {
      await supabase.from('logs').delete().eq('user_id', userId).eq('date', dateKey).eq('goal_id', goalId)
    } else {
      await supabase.from('logs').insert({ user_id: userId, date: dateKey, goal_id: goalId, done: true })
    }
    return this.getLogs(userId)
  },
  async createShare(userId, snapshot, displayName) {
    const id = shortId()
    const { error } = await supabase.from('shares').insert({
      id, user_id: userId, date: snapshot.date, display_name: displayName, snapshot,
    })
    if (error) throw error
    return { id, user_id: userId, date: snapshot.date, display_name: displayName, snapshot }
  },
  async getShare(id) {
    const { data } = await supabase.from('shares').select('*').eq('id', id).maybeSingle()
    if (!data) return null
    return { id: data.id, user_id: data.user_id, date: data.date, display_name: data.display_name, snapshot: data.snapshot }
  },
  async getPublicStats() {
    const { data } = await supabase.from('stats_public').select('*').maybeSingle()
    return data || { users_total: 0, active_last_7d: 0, kcal_total: 0, goals_completed_total: 0 }
  },
}

export const db = hasSupabase ? supa : local
export const dbMode = hasSupabase ? 'supabase' : 'local'
