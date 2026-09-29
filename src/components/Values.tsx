import { motion } from 'framer-motion'
import { EASE, viewportOnce } from '../lib/motion'

const values = [
  { n: '01', title: 'RESPONSIBLE', text: 'Taking ownership of my learning and work.', tint: 'from-cyan/25' },
  { n: '02', title: 'DISCIPLINED', text: 'Maintaining consistency while learning and building.', tint: 'from-violet/25' },
  { n: '03', title: 'CURIOUS', text: 'Exploring new technologies and ideas.', tint: 'from-electric/25' },
  { n: '04', title: 'ADAPTABLE', text: 'Learning and improving as technology evolves.', tint: 'from-blush/20' },
]

export default function Values() {
  return (
    <section aria-label="Personal values" className="mx-auto w-full max-w-6xl px-5 pb-24 sm:px-8 md:pb-32">
      <ul className="grid gap-4 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v, i) => (
          <motion.li
            key={v.n}
            initial={{ opacity: 0, y: 50, rotateX: -18 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.9, ease: EASE, delay: i * 0.12 }}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-ink-800/70 p-6"
          >
            <span aria-hidden="true" className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${v.tint} to-transparent blur-2xl transition-opacity duration-500 group-hover:opacity-100`} />
            <p className="font-display text-sm text-zinc-500">{v.n}</p>
            <h3 className="mt-10 font-display text-xl font-semibold tracking-wide text-white">{v.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{v.text}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
