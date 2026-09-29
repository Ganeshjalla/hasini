import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Reveal, RevealLines } from './ui/Reveal'
import { projects, type Project } from '../data/projects'
import { MentalHealthVisual, UrlReaderVisual } from './ProjectVisuals'
import ProjectModal from './ProjectModal'
import { EASE, viewportOnce } from '../lib/motion'

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: (p: Project) => void }) {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 20 })
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 20 })
  const glow = project.accent === 'cyan' ? 'rgba(34,211,238,0.22)' : 'rgba(139,92,246,0.25)'

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.9, ease: EASE }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType === 'touch') return
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width - 0.5)
        my.set((e.clientY - r.top) / r.height - 0.5)
      }}
      onPointerLeave={() => {
        mx.set(0)
        my.set(0)
      }}
      className={`group relative grid overflow-hidden rounded-3xl border border-white/10 bg-ink-800/70 transition-shadow duration-500 hover:border-white/25 md:grid-cols-2 ${index % 2 ? 'md:[&>div:first-child]:order-2' : ''}`}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 0 80px -20px ${glow}`)}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '')}
    >
      {/* visual */}
      <div className="relative min-h-[300px] overflow-hidden bg-ink-900 [perspective:1100px]">
        <motion.div style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }} className="absolute inset-0">
          {project.visual === 'url-reader' ? <UrlReaderVisual /> : <MentalHealthVisual />}
        </motion.div>
        <div className="absolute left-4 top-4 flex gap-2 transition duration-300 md:translate-y-1 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100">
          {project.technologies.map((t) => (
            <span key={t} className="rounded-full border border-cyan/40 bg-black/60 px-3 py-1 text-xs text-cyan-100 backdrop-blur">{t}</span>
          ))}
        </div>
      </div>

      {/* text */}
      <div className="flex flex-col justify-center p-7 sm:p-10">
        <p className="font-display text-sm text-zinc-500">{project.category}</p>
        <h3 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">{project.title}</h3>
        <p className="mt-4 leading-relaxed text-zinc-400">{project.description}</p>
        {project.features.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.features.map((f) => (
              <li key={f} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-zinc-300">{f}</li>
            ))}
          </ul>
        )}
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="mt-8 inline-flex w-fit items-center gap-2 font-display text-sm font-medium text-white after:absolute after:inset-0 after:content-[''] hover:text-cyan"
          aria-label={`Open details for ${project.title}`}
        >
          View project details <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null)

  return (
    <section id="projects" aria-labelledby="projects-title" className="section-pad">
      <h2 id="projects-title" className="kicker">Projects</h2>
      <RevealLines as="p" className="display mt-8 text-[clamp(2.4rem,6vw,4.6rem)]" lines={['WHAT I', 'HAVE BUILT.']} />
      <Reveal>
        <p className="mt-5 max-w-xl text-zinc-400">Turning classroom learning into practical projects.</p>
      </Reveal>

      <div className="mt-14 space-y-8">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} onOpen={setOpen} />
        ))}
      </div>

      <AnimatePresence>{open && <ProjectModal key={open.id} project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}
