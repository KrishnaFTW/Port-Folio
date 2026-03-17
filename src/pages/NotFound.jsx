import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="card p-6 sm:p-10">
      <div className="text-sm font-semibold text-zinc-300">404</div>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white">
        Page not found
      </h1>
      <p className="mt-2 text-sm text-zinc-400">
        The page you’re looking for doesn’t exist.
      </p>
      <div className="mt-6">
        <Link className="btn btn-primary" to="/">
          Go home
        </Link>
      </div>
    </div>
  )
}

