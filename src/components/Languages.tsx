import { motion, useReducedMotion } from 'framer-motion'
import { RevealLines } from './ui/Reveal'

const languages = [
  { name: 'English', native: 'English', lang: 'en', font: 'font-display' },
  { name: 'Telugu', native: 'తెలుగు', lang: 'te', font: "font-['Noto_Sans_Telugu']" },
  { name: 'Hindi', native: 'हिन्दी', lang: 'hi', font: "font-['Noto_Sans_Devanagari']" },
]

export default function Languages() {
  const reduce = useReducedMotion()
  return (
    <section id="languages" aria-labelledby="lang-title" className="section-pad">
      <h2 id="lang-title" className="kicker">Languages</h2>
      <RevealLines as="p" className="display mt-8 text-[clamp(2.4rem,6vw,4.6rem)]" lines={['THREE', 'LANGUAGES.']} />
      <ul className="mt-14 grid gap-5 sm:grid-cols-3">
        {languages.map((l, i) => (
          <motion.li
            key={l.name}
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 6 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 }}
          >
            <div className="glass rounded-3xl px-6 py-10 text-center">
              <p lang={l.lang} className={`text-4xl font-semibold text-white ${l.font}`}>{l.native}</p>
              <p className="mt-3 text-sm text-zinc-400">{l.name}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
