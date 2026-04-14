import { useEffect, useMemo, useState } from 'react'
import Section from '../components/ui/Section.jsx'

const USERNAME = import.meta.env.VITE_GITHUB_USERNAME || 'KrishnaFTW'

function RepoSkeleton() {
  return (
    <div className="card p-5 animate-pulse">
      <div className="h-4 w-1/2 rounded bg-white/10" />
      <div className="mt-3 h-3 w-full rounded bg-white/10" />
      <div className="mt-2 h-3 w-2/3 rounded bg-white/10" />
      <div className="mt-4 h-8 w-24 rounded bg-white/10" />
    </div>
  )
}

export default function GithubSection() {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    async function loadRepos() {
      try {
        setLoading(true)
        const res = await fetch(
          `https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=6`,
          { signal: controller.signal },
        )
        if (!res.ok) throw new Error('Failed to fetch repositories')
        const data = await res.json()
        setRepos(data)
      } catch (err) {
        if (err.name !== 'AbortError') setError('Unable to load GitHub repos.')
      } finally {
        setLoading(false)
      }
    }
    loadRepos()
    return () => controller.abort()
  }, [])

  const totals = useMemo(() => {
    return repos.reduce(
      (acc, repo) => {
        acc.stars += repo.stargazers_count || 0
        acc.forks += repo.forks_count || 0
        return acc
      },
      { stars: 0, forks: 0 },
    )
  }, [repos])

  return (
    <Section
      id="github"
      eyebrow="Open Source"
      title="GitHub Highlights"
      subtitle={`Live data from @${USERNAME}`}
    >
      <div className="mb-4 grid gap-4 sm:grid-cols-3">
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-white">{repos.length}</div>
          <div className="text-xs text-zinc-400">Shown Repositories</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-white">{totals.stars}</div>
          <div className="text-xs text-zinc-400">Total Stars</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-white">{totals.forks}</div>
          <div className="text-xs text-zinc-400">Total Forks</div>
        </div>
      </div>

      {error ? <p className="text-sm text-rose-300">{error}</p> : null}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <RepoSkeleton key={i} />)
          : repos.map((repo) => (
              <article key={repo.id} className="card p-5">
                <h3 className="text-sm font-semibold text-white">{repo.name}</h3>
                <p className="mt-2 text-sm text-zinc-400 line-clamp-3">
                  {repo.description || 'No description provided.'}
                </p>
                <div className="mt-3 flex gap-2 text-xs text-zinc-500">
                  <span>★ {repo.stargazers_count}</span>
                  <span>⑂ {repo.forks_count}</span>
                </div>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost mt-4"
                >
                  View Repository
                </a>
              </article>
            ))}
      </div>
    </Section>
  )
}

