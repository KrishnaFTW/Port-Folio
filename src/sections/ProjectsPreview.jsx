import { Link } from 'react-router-dom'
import Section from '../components/ui/Section.jsx'
import { projects } from '../data/projects.js'

export default function ProjectsPreview() {
  return (
    <Section
      id="projects"
      eyebrow="Portfolio"
      title="Featured Projects"
      subtitle="A selection of software, data science, and IoT projects."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.slice(0, 6).map((p) => (
          <article key={p.id} className="card overflow-hidden">
            <img
              src={p.image}
              alt={p.title}
              className="aspect-[16/10] w-full object-cover"
              loading="lazy"
            />
            <div className="p-4">
              <h3 className="text-sm font-semibold text-white">{p.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm text-zinc-400">
                {p.description}
              </p>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-5">
        <Link to="/projects" className="btn btn-primary">
          View All Projects
        </Link>
      </div>
    </Section>
  )
}

