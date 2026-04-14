import Section from '../components/ui/Section.jsx'
import { blogPosts } from '../data/blog.js'

export default function BlogSection() {
  return (
    <Section id="blog" eyebrow="Writing" title="Blog & Articles">
      <div className="grid gap-4 md:grid-cols-3">
        {blogPosts.map((post) => (
          <article key={post.id} className="card p-5">
            <div className="text-xs text-zinc-500">{post.date}</div>
            <h3 className="mt-2 text-sm font-semibold text-white">{post.title}</h3>
            <p className="mt-2 text-sm text-zinc-400">{post.description}</p>
            <a className="btn btn-ghost mt-4" href={post.url}>
              Read More
            </a>
          </article>
        ))}
      </div>
    </Section>
  )
}

