import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 },
}

export default function Hero() {
  return (
    <section id="home" className="relative scroll-mt-24">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <motion.div
          className="lg:col-span-7"
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Available for internships & collaborations
          </div>

          <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            Krishna Ranode
          </h1>
          <p className="mt-3 text-base text-zinc-300 sm:text-lg">
            Computer Science Student | Data Science Enthusiast | IoT Developer
          </p>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400">
            I build intelligent, real‑world applications across Data Science, IoT,
            and modern Web Development — focused on clean UX, performance, and
            strong engineering fundamentals.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link className="btn btn-primary" to="/projects">
              View Projects
            </Link>
            <a className="btn btn-ghost" href="/resume.pdf" download>
              Download Resume
            </a>
            <a className="btn btn-ghost" href="/#contact">
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            <span className="chip">Machine Learning</span>
            <span className="chip">React + Tailwind</span>
            <span className="chip">IoT · MQTT</span>
            <span className="chip">Kotlin + Firebase</span>
          </div>
        </motion.div>

        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="card relative overflow-hidden p-6 sm:p-8">
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gradient-to-br from-violet-500/25 to-fuchsia-500/25 blur-2xl" />
            <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-gradient-to-br from-emerald-500/20 to-sky-500/20 blur-2xl" />

            <div className="relative">
              <div className="aspect-square w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-900 to-zinc-950">
                <img
                  src="/profile-placeholder.svg"
                  alt="Krishna Ranode"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <div className="text-zinc-400">Focus</div>
                  <div className="mt-1 font-medium text-white">
                    Data Science
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <div className="text-zinc-400">Also into</div>
                  <div className="mt-1 font-medium text-white">IoT</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

