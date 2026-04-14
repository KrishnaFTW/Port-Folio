import { motion } from 'framer-motion'
import Section from '../components/ui/Section.jsx'
import { certifications } from '../data/certifications.js'

export default function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Credentials"
      title="Certifications"
      subtitle="Industry-recognized learning that supports my projects and skills."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {certifications.map((c, idx) => (
          <motion.article
            key={c.id}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.12) }}
            whileHover={{ y: -4 }}
          >
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/15 via-fuchsia-500/10 to-sky-500/10" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
            </div>

            <div className="relative">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-zinc-400">
                    {c.org}
                  </div>
                  <h3 className="mt-1 text-sm font-semibold text-white">
                    {c.title}
                  </h3>
                </div>
                <img
                  src={c.image}
                  alt={`${c.org} badge`}
                  className="h-10 w-10 rounded-xl border border-white/10 bg-white/5 object-cover"
                  loading="lazy"
                />
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-zinc-500">{c.date}</span>
                <a
                  className="btn btn-primary h-9 px-3 text-xs"
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Certificate
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}

