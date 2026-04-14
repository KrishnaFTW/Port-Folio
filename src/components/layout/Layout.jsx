import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import BackToTop from '../ui/BackToTop.jsx'
import PageTransition from '../ui/PageTransition.jsx'

export default function Layout() {
  return (
    <div className="min-h-dvh bg-zinc-950 text-zinc-100 selection:bg-fuchsia-400/30 selection:text-zinc-50">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 blur-3xl" />
        <div className="absolute -bottom-64 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-r from-emerald-500/10 to-sky-500/10 blur-3xl" />
      </div>

      <Navbar />
      <main className="container-page py-10 sm:py-14">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}

