import { useRef } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink, Info } from 'lucide-react'
import { Icon } from './ui/icons'
import { Reveal, RevealLines } from './ui/Reveal'
import { certifications } from '../data/certifications'

export default function Certifications() {
  const rail = useRef<HTMLUListElement>(null)
  const scrollBy = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * 320, behavior: 'smooth' })

  return (
    <section id="certifications" aria-labelledby="cert-title" className="section-pad">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 id="cert-title" className="kicker">Learning Beyond the Classroom</h2>
          <RevealLines as="p" className="display mt-8 text-[clamp(2.4rem,6vw,4.6rem)]" lines={['CERTIFIED', 'CURIOSITY.']} />
        </div>
        <div className="hidden gap-2 md:flex">
          <button type="button" onClick={() => scrollBy(-1)} aria-label="Scroll certifications left" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-cyan/50">
            <ChevronLeft size={18} />
          </button>
          <button type="button" onClick={() => scrollBy(1)} aria-label="Scroll certifications right" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-cyan/50">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <Reveal>
        <ul
          ref={rail}
          tabIndex={0}
          aria-label="Certifications, scroll horizontally"
          className="horizontal-scroll -mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 sm:-mx-8 sm:px-8"
        >
          {certifications.map((c) => (
            <li key={c.id} className="w-[17rem] shrink-0 snap-start sm:w-80">
              <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-ink-700 to-ink-900 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan/40">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/70 to-transparent" />
                <span aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border border-white/[0.06]" />
                <span aria-hidden="true" className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full border border-white/[0.04]" />

                <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-violet/40 to-cyan/30 text-white ring-1 ring-white/15">
                  <Icon name={c.icon} size={22} />
                </span>
                <p className="mt-6 text-xs text-zinc-500">{c.category}</p>
                <h3 className="mt-1 font-display text-xl font-semibold leading-snug text-white">{c.title}</h3>
                {c.issuer && <p className="mt-1 text-sm text-zinc-400">Issued by {c.issuer}</p>}

                <div className="mt-auto pt-8">
                  {c.url ? (
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-cyan hover:underline">
                      View Certificate <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-sm text-zinc-500" title="A certificate link has not been added yet">
                      <Info size={14} aria-hidden="true" /> Certificate details
                    </span>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
