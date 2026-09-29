import { lazy, useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { GraduationCap, School } from 'lucide-react'
import SceneCanvas from './SceneCanvas'
import { RevealLines } from './ui/Reveal'
import { education, learningPath, type EducationEntry } from '../data/education'

const EducationScene = lazy(() => import('./3d/EducationScene'))

function TimelineItem({ entry, progress, threshold }: { entry: EducationEntry; progress: MotionValue<number>; threshold: number }) {
  const lit = useTransform(progress, [threshold - 0.12, threshold], [0, 1])
  const cardOpacity = useTransform(lit, [0, 1], [0.5, 1])
  const Icon = entry.prominent ? GraduationCap : School

  return (
    <li className="relative pb-16 pl-12 last:pb-0 sm:pl-14">
      {/* node */}
      <span className="absolute left-0 top-1 grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-ink-900" aria-hidden="true">
        <motion.span style={{ opacity: lit }} className="absolute inset-0 rounded-full bg-cyan shadow-[0_0_22px_6px_rgba(34,211,238,0.55)]" />
        <span className="relative h-2 w-2 rounded-full bg-ink-950" />
      </span>

      <motion.div style={{ opacity: cardOpacity }} className={entry.prominent ? 'glass rounded-2xl p-6 sm:p-8' : ''}>
        <p className="font-display text-sm tracking-[0.2em] text-cyan">{entry.period}</p>
        <div className="mt-2 flex items-start gap-3">
          <Icon size={entry.prominent ? 26 : 20} className="mt-1 shrink-0 text-zinc-500" aria-hidden="true" />
          <div>
            <h3 className={`font-display font-semibold text-white ${entry.prominent ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>{entry.title}</h3>
            {entry.institution && <p className="mt-1 text-lg text-zinc-300">{entry.institution}</p>}
            {entry.score && <p className="mt-1 text-zinc-400">Score: <span className="font-medium text-white">{entry.score}</span></p>}
          </div>
        </div>
      </motion.div>
    </li>
  )
}

export default function Education() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })

  return (
    <section id="education" aria-labelledby="education-title" className="section-pad">
      <h2 id="education-title" className="kicker">My Academic Journey</h2>
      <RevealLines as="p" className="display mt-8 text-[clamp(2.4rem,6vw,4.6rem)]" lines={['FROM SCHOOL', 'TO SOFTWARE.']} />

      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div className="relative">
          <div aria-hidden="true" className="absolute bottom-0 left-[13px] top-2 w-px bg-white/10" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: scrollYProgress, transformOrigin: 'top' }}
            className="absolute bottom-0 left-[13px] top-2 w-px bg-gradient-to-b from-cyan via-violet to-blush shadow-[0_0_12px_rgba(34,211,238,0.7)]"
          />
          <ol ref={ref} className="relative">
            {education.map((e, i) => (
              <TimelineItem key={e.id} entry={e} progress={scrollYProgress} threshold={0.15 + (i / (education.length - 1)) * 0.75} />
            ))}
          </ol>
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative h-[340px] overflow-hidden rounded-3xl border border-white/10 bg-ink-900/60 sm:h-[420px]">
            <SceneCanvas
              className="h-full w-full"
              label={`Floating 3D study environment: books, laptop, graduation cap and circuit board, with a path from ${learningPath.join(' to ')}.`}
              caption="Learning to career"
              cameraPosition={[0, 0.3, 8]}
              fov={45}
            >
              {(env) => <EducationScene {...env} />}
            </SceneCanvas>
          </div>
          <p className="mt-4 text-center font-display text-sm tracking-[0.18em] text-zinc-400">
            {learningPath.join('  →  ')}
          </p>
        </div>
      </div>
    </section>
  )
}
