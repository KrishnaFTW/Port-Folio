import SocialLinks from '../ui/SocialLinks.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="container-page flex flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-center">
        <div>
          <div className="text-sm font-semibold text-white">Krishna Ranode</div>
          <div className="mt-1 text-sm text-zinc-400">
            Computer Science Student · Data Science · IoT
          </div>
          <div className="mt-3 text-xs text-zinc-500">
            © {new Date().getFullYear()} Krishna Ranode. All rights reserved.
          </div>
        </div>
        <SocialLinks />
      </div>
    </footer>
  )
}

