import { useState } from 'react'
import { useStore } from '../store/useStore'

export default function ShareButton() {
  const { createShare, goals, logs } = useStore()
  const [busy, setBusy] = useState(false)
  const [url, setUrl] = useState(null)
  const [err, setErr] = useState(null)

  const anyDone = goals.some(g => {
    const today = new Date().toISOString().slice(0, 10)
    return (logs[today] || {})[g.id]
  })

  const onShare = async () => {
    setBusy(true); setErr(null)
    try {
      const res = await createShare()
      if (!res) throw new Error('Could not create share')
      const link = `${window.location.origin}/s/${res.id}`
      setUrl(link)
      // Try native share first, fall back to clipboard
      if (navigator.share) {
        try { await navigator.share({ title: 'My Stride today', text: 'Here\'s my daily card on Stride 👇', url: link }) } catch {}
      } else if (navigator.clipboard) {
        try { await navigator.clipboard.writeText(link) } catch {}
      }
    } catch (e) { console.error(e); setErr('Could not create share. Please try again.') }
    finally { setBusy(false) }
  }

  return (
    <div>
      <button onClick={onShare} disabled={busy || !anyDone}
        title={anyDone ? 'Share today\'s card' : 'Tick at least one goal to share'}
        className="btn-outline w-full text-sm disabled:opacity-50 disabled:cursor-not-allowed">
        {busy ? 'Creating link…' : url ? '✓ Link copied — share again?' : '🔗 Share today\'s card'}
      </button>
      {url && (
        <div className="mt-3 p-3 rounded-lg bg-slate-50 text-xs break-all">
          <div className="text-slate-500 font-semibold mb-1">Shareable link</div>
          <a href={url} target="_blank" rel="noreferrer" className="text-brand-700 underline">{url}</a>
        </div>
      )}
      {err && <div className="mt-2 text-xs text-red-600">{err}</div>}
    </div>
  )
}
