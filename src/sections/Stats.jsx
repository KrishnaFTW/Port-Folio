import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import Section from '../components/ui/Section.jsx'

const stats = [
  { label: 'Projects Completed', value: 12 },
  { label: 'Certifications Earned', value: 4 },
  { label: 'GitHub Repos', value: 20 },
  { label: 'Technologies Known', value: 18 },
]

function Counter({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let frame
    const start = performance.now()
    const duration = 900
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      setCount(Math.round(value * progress))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, value])

  return <span ref={ref}>{count}</span>
}

export default function Stats() {
  return (
    <Section id="stats" eyebrow="Impact" title="Quick Stats">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <article key={s.label} className="card p-5 text-center">
            <div className="text-3xl font-bold text-white">
              <Counter value={s.value} />+
            </div>
            <div className="mt-2 text-xs uppercase tracking-wide text-zinc-400">
              {s.label}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

