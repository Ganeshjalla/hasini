import { lazy, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import SceneCanvas from './SceneCanvas'
import { Icon } from './ui/icons'
import { skills } from '../data/skills'

const ConstellationScene = lazy(() => import('./3d/ConstellationScene'))
const nodes = skills.filter((s) => s.constellation)

export default function Constellation() {
  const [hovered, setHovered] = useState<string | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const sel = nodes.find((n) => n.id === selected)

  return (
    <div className="mt-24">
      <h3 className="font-display text-2xl font-semibold text-white">Technology constellation</h3>
      <p className="mt-2 max-w-xl text-sm text-zinc-400">
        Everything connects back to Computer Science. Drag to rotate, hover to reveal, click a node for details.
      </p>

      <div className="relative mt-6 h-[440px] overflow-hidden rounded-3xl border border-white/10 bg-ink-900/60 md:h-[560px]">
        <SceneCanvas
          className="h-full w-full"
          label="Interactive 3D constellation with Computer Science at the centre, connected to C, Python, Java, HTML, CSS, AI, Cybersecurity, Android and Quantum Computing. The same technologies are available as buttons below."
          caption="Technology constellation"
          cameraPosition={[0, 0, 9]}
          fov={50}
        >
          {(env) => (
            <ConstellationScene {...env} nodes={nodes} hovered={hovered} selected={selected} onHover={setHovered} onSelect={(id) => setSelected((cur) => (cur === id ? null : id))} />
          )}
        </SceneCanvas>

        <AnimatePresence>
          {sel && (
            <motion.div
              key={sel.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="glass absolute bottom-4 left-4 right-4 rounded-2xl p-4 md:right-auto md:w-80"
              role="status"
            >
              <button type="button" onClick={() => setSelected(null)} className="absolute right-3 top-3 text-zinc-400 hover:text-white" aria-label="Close technology details">
                <X size={16} />
              </button>
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 text-cyan">
                  <Icon name={sel.icon} size={18} />
                </span>
                <h4 className="font-display text-lg font-semibold text-white">{sel.name}</h4>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">{sel.description}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Keyboard / touch accessible twin of the 3D nodes */}
      <div role="group" aria-label="Technologies in the constellation" className="mt-4 flex flex-wrap gap-2">
        {nodes.map((n) => (
          <button
            key={n.id}
            type="button"
            aria-pressed={selected === n.id}
            onClick={() => setSelected((cur) => (cur === n.id ? null : n.id))}
            onMouseEnter={() => setHovered(n.id)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(n.id)}
            onBlur={() => setHovered(null)}
            className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
              selected === n.id ? 'border-cyan/60 bg-cyan/10 text-white' : 'border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/30'
            }`}
          >
            {n.name}
          </button>
        ))}
      </div>
    </div>
  )
}
