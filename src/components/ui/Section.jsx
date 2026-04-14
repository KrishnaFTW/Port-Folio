import { motion } from 'framer-motion'

export default function Section({ id, eyebrow, title, subtitle, children }) {
  return (
    <section id={id} className="scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        <div className="mb-6 sm:mb-8">
          {eyebrow ? (
            <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              {eyebrow}
            </div>
          ) : null}
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">
              {subtitle}
            </p>
          ) : null}
        </div>

        {children}
      </motion.div>
    </section>
  )
}

