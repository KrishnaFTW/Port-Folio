import { useState } from 'react'
import Section from '../components/ui/Section.jsx'

export default function ResumeSection() {
  const [open, setOpen] = useState(false)

  return (
    <Section id="resume" eyebrow="Resume" title="Resume & Profile">
      <div className="card p-6 sm:p-8">
        <p className="text-sm text-zinc-400">
          Keep your latest resume in `public/resume.pdf` and use these controls.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a className="btn btn-primary" href="/resume.pdf" download>
            Download Resume
          </a>
          <button className="btn btn-ghost" onClick={() => setOpen(true)}>
            Preview Resume
          </button>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-black/60 p-4">
          <div className="w-full max-w-4xl rounded-2xl border border-white/10 bg-zinc-900 p-3">
            <div className="mb-2 flex justify-end">
              <button className="btn btn-ghost" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
            <iframe
              src="/resume.pdf"
              title="Resume preview"
              className="h-[70vh] w-full rounded-xl border border-white/10"
            />
          </div>
        </div>
      ) : null}
    </Section>
  )
}

