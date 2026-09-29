import { motion } from 'framer-motion'
import { Github, ExternalLink, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { Project } from '../data/projects'
import ArchitectureDiagram from './ArchitectureDiagram'

export default function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeBtn = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeBtn.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return onClose()
      if (e.key !== 'Tab' || !panel.current) return
      const focusable = panel.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled])')
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      previouslyFocused?.focus()
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[150] overflow-y-auto bg-ink-950/95 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative mx-auto min-h-full max-w-5xl px-5 py-20 sm:px-8"
      >
        <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close project details" className="fixed right-5 top-5 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur transition hover:border-cyan/60">
          <X size={18} />
        </button>

        <p className="kicker">{project.category}</p>
        <h2 id="project-modal-title" className="display mt-5 text-[clamp(2.2rem,6vw,4.2rem)]">{project.title}</h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-300">{project.description}</p>

        <div className="mt-12 grid gap-12 md:grid-cols-[1.2fr_1fr]">
          <div className="space-y-10">
            <div>
              <h3 className="font-display text-sm uppercase tracking-[0.2em] text-zinc-500">Technologies</h3>
              {project.technologies.length ? (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <li key={t} className="rounded-full border border-cyan/30 bg-cyan/10 px-3.5 py-1 text-sm text-cyan-100">{t}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-zinc-500">Technology details will be added.</p>
              )}
            </div>

            {project.features.length > 0 && (
              <div>
                <h3 className="font-display text-sm uppercase tracking-[0.2em] text-zinc-500">Features</h3>
                <ul className="mt-3 space-y-2 text-zinc-300">
                  {project.features.map((f) => (
                    <li key={f} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-1 w-3 shrink-0 rounded bg-cyan" />{f}</li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h3 className="font-display text-sm uppercase tracking-[0.2em] text-zinc-500">Project concept</h3>
              <p className="mt-3 leading-relaxed text-zinc-300">{project.concept}</p>
              {project.note && <p className="mt-3 rounded-lg border border-white/10 bg-white/[0.03] p-3 text-sm text-zinc-400">{project.note}</p>}
            </div>

            {(project.liveUrl || project.githubUrl) && (
              <div className="flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a className="btn-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} aria-hidden="true" /> Live demo</a>
                )}
                {project.githubUrl && (
                  <a className="btn-ghost" href={project.githubUrl} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true" /> GitHub</a>
                )}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-white/10 bg-ink-800/60 p-6">
            <ArchitectureDiagram steps={project.architecture} label={project.architectureLabel} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
