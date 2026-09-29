import { Fragment } from 'react'
import { motion } from 'framer-motion'

/** Vertical flow with animated connecting lines. Steps come straight from project data. */
export default function ArchitectureDiagram({ steps, label }: { steps: string[]; label: string }) {
  return (
    <figure>
      <figcaption className="mb-4 font-display text-sm text-zinc-400">{label}</figcaption>
      <ol className="flex flex-col items-center">
        {steps.map((s, i) => (
          <Fragment key={s}>
            <motion.li
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 + i * 0.12, duration: 0.5 }}
              className="w-full max-w-xs rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-center font-display text-sm tracking-wide text-white"
            >
              {s}
            </motion.li>
            {i < steps.length - 1 && (
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{ delay: 0.25 + i * 0.12, duration: 0.4 }}
                style={{ transformOrigin: 'top' }}
                className="flow-line my-1 block h-6 w-0.5"
              />
            )}
          </Fragment>
        ))}
      </ol>
    </figure>
  )
}
