import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import ThemeToggle from '../ui/ThemeToggle.jsx'

const nav = [
  { to: '/#home', label: 'Home', section: 'home' },
  { to: '/#about', label: 'About', section: 'about' },
  { to: '/#skills', label: 'Skills', section: 'skills' },
  { to: '/#projects', label: 'Projects', section: 'projects' },
  { to: '/#certifications', label: 'Certifications', section: 'certifications' },
  { to: '/projects', label: 'All Projects' },
  { to: '/#contact', label: 'Contact' },
]

function isHashLinkActive(location, to) {
  if (!to.includes('#')) return location.pathname === to
  const [path, hash] = to.split('#')
  return location.pathname === path && location.hash === `#${hash}`
}

export default function Navbar() {
  const location = useLocation()
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    if (location.pathname !== '/') return

    const ids = [
      'home',
      'about',
      'skills',
      'projects',
      'certifications',
      'contact',
    ]
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) setActiveSection(visible[0].target.id)
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0.2, 0.5, 0.8] },
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [location.pathname])

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/70 backdrop-blur supports-[backdrop-filter]:bg-zinc-950/50">
      <div className="container-page flex items-center justify-between py-3">
        <NavLink
          to="/"
          className="flex items-center gap-2 rounded-xl px-2 py-1 text-sm font-semibold tracking-tight text-white"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xs font-black">
            KR
          </span>
          <span className="hidden sm:block">Krishna Ranode</span>
        </NavLink>

        <nav className="flex items-center gap-1">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => {
                const active =
                  isActive ||
                  isHashLinkActive(location, item.to) ||
                  (location.pathname === '/' && item.section === activeSection)
                    ? true
                    : false
                return [
                  'rounded-xl px-3 py-2 text-sm transition',
                  active ? 'bg-white/10 text-white' : 'text-zinc-300 hover:bg-white/5 hover:text-white',
                ].join(' ')
              }}
            >
              {item.label}
            </NavLink>
          ))}

          <div className="ml-1">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  )
}

