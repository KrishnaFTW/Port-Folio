import { useEffect, useMemo, useState } from 'react'

function getInitialTheme() {
  const stored = localStorage.getItem('theme')
  if (stored === 'light' || stored === 'dark') return stored
  return 'dark'
}

export default function ThemeToggle() {
  const initial = useMemo(() => getInitialTheme(), [])
  const [theme, setTheme] = useState(initial)

  useEffect(() => {
    localStorage.setItem('theme', theme)
    document.documentElement.classList.remove('dark', 'light')
    document.documentElement.classList.add(theme)
  }, [theme])

  return (
    <button
      type="button"
      className="btn btn-ghost h-10 w-10 px-0"
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
    >
      <span className="text-base">{theme === 'dark' ? '☾' : '☀'}</span>
    </button>
  )
}

