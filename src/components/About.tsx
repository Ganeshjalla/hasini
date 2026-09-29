import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { Check } from 'lucide-react'
import { Reveal, RevealLines } from './ui/Reveal'

/** Floating 3D "digital notebook" — CSS 3D, no WebGL cost. */
function Notebook() {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-1, 1], [10, -10]), { stiffness: 120, damping: 18 })
  const ry = useSpring(useTransform(mx, [-1, 1], [-14, 14]), { stiffness: 120, damping: 18 })

  return (
    <div
      className="relative mx-auto mt-10 h-64 w-full max-w-sm [perspective:1000px]"
      onPointerMove={(e) => {
        if (reduce) return
        const r = e.currentTarget.getBoundingClientRect()
        mx.set(((e.clientX - r.left) / r.width) * 2 - 1)
        my.set(((e.clientY - r.top) / r.height) * 2 - 1)
      }}
      onPointerLeave={() => {
        mx.set(0)
        my.set(0)
      }}
    >
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 rounded-2xl border border-violet/30 bg-gradient-to-br from-violet/20 to-transparent" style={{ transform: 'translateZ(-24px)' }} />
        <div className="glass absolute inset-0 rounded-2xl p-5" style={{ transform: 'translateZ(14px)' }}>
          <div className="mb-4 flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-blush/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-violet/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-cyan/70" />
          </div>
          <p className="font-display text-sm text-white">My learning notebook</p>
          <ul className="mt-4 space-y-3 text-sm text-zinc-300">
            {['C — programming fundamentals', 'Python — problem solving', 'Java — object-oriented basics'].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <Check size={14} className="text-cyan" aria-hidden="true" /> {t}
              </li>
            ))}
            <li className="flex items-center gap-2.5 text-zinc-500">
              <span className="h-3.5 w-3.5 rounded-sm border border-zinc-600" aria-hidden="true" /> Next: keep building
              <span className="animate-blink text-cyan" aria-hidden="true">|</span>
            </li>
          </ul>
        </div>
        <div className="glass absolute -right-3 -top-4 rounded-lg px-3 py-1.5 font-mono text-xs text-cyan" style={{ transform: 'translateZ(50px)' }} aria-hidden="true">
          learn();
        </div>
      </motion.div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-pad">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 id="about-title" className="kicker">About Me</h2>
          <RevealLines as="p" className="display mt-8 text-[clamp(3rem,8vw,6.2rem)]" lines={['CURIOUS', 'BY NATURE.']} />
        </div>
        <div>
          <Reveal>
            <p className="text-lg leading-relaxed text-zinc-300">
              I am a Computer Science Engineering student at Lendi Institute, currently pursuing my B.Tech from 2024 to 2028. I am passionate about learning programming and exploring new technologies. I consider myself responsible and disciplined, and I continuously work on improving my technical and problem-solving skills.
            </p>
            <p className="mt-5 leading-relaxed text-zinc-400">
              I enjoy exploring new technologies, solving problems, and building projects that strengthen my technical skills. I am looking forward to gaining my first professional experience in the IT industry.
            </p>
          </Reveal>
          <Notebook />
        </div>
      </div>
    </section>
  )
}
