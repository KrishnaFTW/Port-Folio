const links = [
  { href: 'https://github.com/KrishnaFTW', label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/krishna-ranode-861394337?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app/', label: 'LinkedIn' },
  { href: 'mailto:krishnaranode@gmail.com', label: 'Email' },
]

export default function SocialLinks() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target={l.href.startsWith('http') ? '_blank' : undefined}
          rel={l.href.startsWith('http') ? 'noreferrer' : undefined}
          className="chip hover:bg-white/10 hover:text-white transition"
        >
          {l.label}
        </a>
      ))}
    </div>
  )
}

