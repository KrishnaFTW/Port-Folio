import { useEffect, useState } from 'react'
import Section from '../components/ui/Section.jsx'
import { testimonials } from '../data/testimonials.js'

export default function Testimonials() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length)
    }, 3500)
    return () => clearInterval(timer)
  }, [])

  const item = testimonials[index]

  return (
    <Section id="testimonials" eyebrow="Social Proof" title="Testimonials">
      <div className="card p-6 sm:p-8">
        <p className="text-base leading-relaxed text-zinc-200">"{item.quote}"</p>
        <div className="mt-4 text-sm text-zinc-400">
          {item.name} · {item.role}
        </div>
        <div className="mt-4 flex gap-2">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              className={`h-2 w-8 rounded-full transition ${
                i === index ? 'bg-violet-400' : 'bg-white/20'
              }`}
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </Section>
  )
}

