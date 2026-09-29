import { motion } from 'framer-motion'
import { Icon } from './ui/icons'
import { Reveal, RevealLines } from './ui/Reveal'
import { skillCategories, skills } from '../data/skills'
import { viewportOnce, EASE } from '../lib/motion'
import Constellation from './Constellation'

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section-pad">
      <h2 id="skills-title" className="kicker">What I&apos;m Learning</h2>
      <RevealLines as="p" className="display mt-8 text-[clamp(2.4rem,6vw,4.6rem)]" lines={['A GROWING', 'TOOLKIT.']} />
      <Reveal>
        <p className="mt-5 max-w-xl text-zinc-400">
          These are the technologies I am studying and exploring: a snapshot of my learning journey, not a ranking of expertise.
        </p>
      </Reveal>

      <div className="mt-14 space-y-12">
        {skillCategories.map((cat) => {
          const items = skills.filter((s) => s.category === cat.id)
          return (
            <div key={cat.id}>
              <div className="mb-4 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-white/10 pb-3">
                <h3 className="font-display text-lg font-semibold text-white">{cat.title}</h3>
                <p className="text-sm text-zinc-500">{cat.blurb}</p>
              </div>
              <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
                {items.map((s, i) => (
                  <motion.li
                    key={s.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewportOnce}
                    transition={{ duration: 0.7, ease: EASE, delay: i * 0.07 }}
                    className="group rounded-2xl border border-white/10 bg-ink-800/60 p-4 transition duration-300 hover:-translate-y-1 hover:border-cyan/40 hover:bg-ink-700/80 sm:p-5"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet/30 to-cyan/20 text-cyan-100 ring-1 ring-white/10">
                      <Icon name={s.icon} />
                    </span>
                    <h4 className="mt-4 font-display text-base font-semibold text-white">{s.name}</h4>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-400">{s.description}</p>
                  </motion.li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>

      <Constellation />
    </section>
  )
}
