import { motion } from 'framer-motion'
import Section from '../components/ui/Section.jsx'

const groups = [
  { title: 'Programming', items: ['Java', 'Python', 'Kotlin', 'JavaScript'] },
  {
    title: 'Data Science',
    items: [
      'Machine Learning',
      'XGBoost',
      'LightGBM',
      'Scikit-learn',
      'Data Visualization',
    ],
  },
  { title: 'Web Development', items: ['HTML', 'CSS', 'React', 'Tailwind'] },
  { title: 'Tools', items: ['Git', 'Firebase', 'Netlify', 'XAMPP'] },
]

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Stack" title="Skills & Technologies">
      <div className="grid gap-4 md:grid-cols-2">
        {groups.map((group) => (
          <article key={group.title} className="card p-5">
            <h3 className="text-sm font-semibold text-white">{group.title}</h3>
            <div className="mt-4 space-y-3">
              {group.items.map((item, idx) => {
                const width = 55 + ((idx + 2) * 9) % 40
                return (
                  <div key={item}>
                    <div className="mb-1 flex items-center justify-between text-xs text-zinc-400">
                      <span>{item}</span>
                      <span>{width}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10">
                      <motion.div
                        className="h-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${width}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

