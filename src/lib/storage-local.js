// Storage abstraction. Today: localStorage, user-scoped.
// Tomorrow: replace with REST/Supabase without touching stores/components.
const PREFIX = 'stride:v1'

const key = (userId, slice) => `${PREFIX}:${userId || 'anon'}:${slice}`

export const storage = {
  get(userId, slice, fallback) {
    try {
      const raw = localStorage.getItem(key(userId, slice))
      return raw ? JSON.parse(raw) : fallback
    } catch { return fallback }
  },
  set(userId, slice, value) {
    try { localStorage.setItem(key(userId, slice), JSON.stringify(value)) } catch {}
  },
  remove(userId, slice) {
    try { localStorage.removeItem(key(userId, slice)) } catch {}
  },
  // Global (non user-scoped) helpers
  getGlobal(k, fallback) {
    try { const r = localStorage.getItem(`${PREFIX}:${k}`); return r ? JSON.parse(r) : fallback } catch { return fallback }
  },
  setGlobal(k, v) {
    try { localStorage.setItem(`${PREFIX}:${k}`, JSON.stringify(v)) } catch {}
  },
}
