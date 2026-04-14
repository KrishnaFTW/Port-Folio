import { motion } from 'framer-motion'
import Section from '../components/ui/Section.jsx'
import { timelineItems } from '../data/timeline.js'

export default function Timeline() {
  return (
    <Section id="timeline" eyebrow="Journey" title="Education & Experience Timeline">
      <div className="relative ml-2 border-l border-white/15 pl-6">
        {timelineItems.map((item, index) => (
          <motion.article
            key={item.id}
            className="relative mb-6 rounded-xl border border-white/10 bg-white/5 p-4"
            initial={{ opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.15) }}
          >
            <span className="absolute -left-[35px] top-6 h-3 w-3 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500" />
            <div className="text-xs uppercase tracking-wide text-zinc-500">
              {item.type} · {item.date}
            </div>
            <h3 className="mt-1 text-sm font-semibold text-white">{item.title}</h3>
            <p className="mt-1 text-xs text-zinc-400">{item.subtitle}</p>
            <p className="mt-2 text-sm text-zinc-300">{item.description}</p>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}

