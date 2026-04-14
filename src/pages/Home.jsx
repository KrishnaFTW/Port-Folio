import Hero from '../sections/Hero.jsx'
import About from '../sections/About.jsx'
import Skills from '../sections/Skills.jsx'
import ProjectsPreview from '../sections/ProjectsPreview.jsx'
import Certifications from '../sections/Certifications.jsx'
import ResumeSection from '../sections/ResumeSection.jsx'
import Timeline from '../sections/Timeline.jsx'
import Stats from '../sections/Stats.jsx'
import Testimonials from '../sections/Testimonials.jsx'
import BlogSection from '../sections/BlogSection.jsx'
import GithubSection from '../sections/GithubSection.jsx'
import ContactSection from '../sections/ContactSection.jsx'

export default function Home() {
  return (
    <div className="space-y-16 sm:space-y-20">
      <Hero />
      <About />
      <Skills />
      <ProjectsPreview />
      <Certifications />
      <ResumeSection />
      <Timeline />
      <Stats />
      <Testimonials />
      <BlogSection />
      <GithubSection />
      <ContactSection />
    </div>
  )
}

