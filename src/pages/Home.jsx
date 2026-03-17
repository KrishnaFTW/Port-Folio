import Hero from '../sections/Hero.jsx'

export default function Home() {
  return (
    <div className="space-y-16 sm:space-y-20">
      <Hero />
      <div id="contact" className="card p-6 sm:p-8">
        <div className="text-lg font-semibold text-white">Contact</div>
        <p className="mt-2 text-sm text-zinc-400">
          Contact section is being built next. Email:{" "}
          <a className="text-white underline underline-offset-4" href="mailto:krishnaranode@gmail.com">
            krishnaranode@gmail.com
          </a>
        </p>
      </div>
    </div>
  )
}

