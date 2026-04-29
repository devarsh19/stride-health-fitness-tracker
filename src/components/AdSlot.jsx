import { useEffect } from 'react'

/**
 * AdSlot — reserves layout space for future ads.
 *
 * Today: renders nothing in production, a dashed placeholder in dev.
 * Tomorrow: flip `VITE_ADS_ENABLED=true` and drop your AdSense/other snippet
 *           in the `pushAd()` block below. No other code needs to change.
 *
 * Usage:
 *   <AdSlot slot="home-below-quotes" size="leaderboard" />
 *   <AdSlot slot="dashboard-sidebar" size="rectangle" />
 */
const SIZES = {
  leaderboard: { w: 728, h: 90,  cls: 'h-[90px]  max-w-[728px]' },
  rectangle:   { w: 336, h: 280, cls: 'h-[280px] max-w-[336px]' },
  banner:      { w: 320, h: 50,  cls: 'h-[50px]  max-w-[320px]' },
}

const ENABLED = import.meta.env.VITE_ADS_ENABLED === 'true'
const CLIENT  = import.meta.env.VITE_ADSENSE_CLIENT // e.g. 'ca-pub-XXXXX'

export default function AdSlot({ slot, size = 'leaderboard', className = '' }) {
  const dim = SIZES[size] || SIZES.leaderboard

  useEffect(() => {
    if (!ENABLED) return
    try {
      // AdSense push — uncomment & wire up once a publisher account is approved.
      // (window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch {}
  }, [slot])

  if (!ENABLED) {
    if (import.meta.env.DEV) {
      return (
        <div className={`mx-auto w-full ${dim.cls} border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center text-xs text-slate-400 ${className}`}>
          Ad placeholder · {slot} · {size}
        </div>
      )
    }
    return null
  }

  return (
    <ins className={`adsbygoogle block mx-auto ${dim.cls} ${className}`}
         style={{ display: 'block' }}
         data-ad-client={CLIENT}
         data-ad-slot={slot}
         data-ad-format="auto"
         data-full-width-responsive="true" />
  )
}
