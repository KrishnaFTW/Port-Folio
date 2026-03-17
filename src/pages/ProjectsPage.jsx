import { Link } from 'react-router-dom'
import { projects } from '../data/projects.js'

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Projects
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Full project section is being built next.
          </p>
        </div>
        <Link className="btn btn-ghost" to="/">
          Back to Home
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.id} className="card overflow-hidden">
            <div className="aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-white/5">
              <img
                src={p.image}
                alt={p.title}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="p-5">
              <h2 className="text-base font-semibold text-white">{p.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {p.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  className="btn btn-ghost"
                  href={p.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
                <a
                  className="btn btn-primary"
                  href={p.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

