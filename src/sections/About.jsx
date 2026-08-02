import Section from '../components/ui/Section.jsx'


export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Computer Science student with a builder mindset"
      subtitle="I enjoy building practical systems that connect software, data, and hardware."
    >
      <div className="card p-6 sm:p-8">
        <p className="text-sm leading-relaxed text-zinc-300">
          I am a Computer Science student passionate about Data Science, IoT, and
          Web Development. I enjoy building intelligent systems and real-world
          applications using modern technologies.
        </p>
      </div>
    </Section>
  )
}

