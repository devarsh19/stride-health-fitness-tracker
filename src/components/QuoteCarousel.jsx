import { useEffect, useState } from 'react'
import { QUOTES } from '../data/quotes'

export default function QuoteCarousel() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % QUOTES.length), 5000)
    return () => clearInterval(t)
  }, [])
  const q = QUOTES[i]
  return (
    <div className="relative bg-gradient-to-br from-brand-600 to-teal-600 text-white rounded-3xl p-6 sm:p-10 md:p-14 shadow-lg overflow-hidden">
      <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full" />
      <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-white/10 rounded-full" />
      <div className="relative">
        <div className="text-5xl mb-4 opacity-70">"</div>
        <p key={i} className="text-lg sm:text-xl md:text-2xl font-semibold leading-relaxed animate-fade-in min-h-[4rem]">
          {q.text}
        </p>
        <p className="mt-4 text-white/80 font-medium">— {q.author}</p>
        <div className="mt-8 flex gap-2">
          {QUOTES.map((_, idx) => (
            <button key={idx} onClick={() => setI(idx)}
              className={`h-1.5 rounded-full transition-all ${idx === i ? 'w-8 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/70'}`}
              aria-label={`Quote ${idx + 1}`} />
          ))}
        </div>
      </div>
    </div>
  )
}
