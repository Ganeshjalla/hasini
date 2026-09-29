import { ArrowRight } from 'lucide-react'
import { Reveal, RevealLines } from './ui/Reveal'

export default function NextChapter() {
  return (
    <section id="next" aria-labelledby="next-title" className="section-pad">
      <h2 id="next-title" className="kicker">Next Chapter</h2>
      <RevealLines as="p" className="display mt-8 text-[clamp(3rem,9vw,7.5rem)]" lines={['FROM LEARNING', 'TO BUILDING.']} />
      <Reveal delay={0.2} className="mt-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <p className="max-w-xl text-lg leading-relaxed text-zinc-300">
          I am currently focused on strengthening my programming fundamentals, exploring modern technologies, building meaningful projects, and preparing for my first opportunity in the IT industry.
        </p>
        <a href="#contact" aria-label="Go to contact section" className="group inline-flex items-center gap-4 font-display text-sm text-white">
          <span className="grid h-14 w-14 place-items-center rounded-full border border-white/20 transition group-hover:border-cyan group-hover:bg-cyan/10">
            <ArrowRight aria-hidden="true" className="animate-nudge text-cyan" />
          </span>
          Let&apos;s talk
        </a>
      </Reveal>
    </section>
  )
}
