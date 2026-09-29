import { lazy } from 'react'
import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import SceneCanvas from './SceneCanvas'
import { fadeUp, stagger } from '../lib/motion'
import { site } from '../config/site'
import { useResumeStatus } from '../hooks/useResumeStatus'

const HeroScene = lazy(() => import('./3d/HeroScene'))

export default function Hero({ ready }: { ready: boolean }) {
  const resume = useResumeStatus()

  return (
    <section id="home" aria-label="Introduction" className="relative mx-auto grid min-h-screen w-full max-w-6xl items-center gap-4 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pt-24">
      <motion.div initial="hidden" animate={ready ? 'show' : 'hidden'} variants={stagger(0.12, 0.05)} className="relative z-10">
        <motion.p variants={fadeUp} className="kicker">
          Computer Science Engineering Student
        </motion.p>

        <motion.h1 variants={fadeUp} className="display mt-6 text-[clamp(2.6rem,7.2vw,5.4rem)]">
          <span className="sr-only">Talachutla Hasini — </span>
          <span className="block">LEARNING TODAY.</span>
          <span className="block bg-gradient-to-r from-white via-zinc-300 to-cyan bg-clip-text text-transparent">BUILDING TOMORROW.</span>
        </motion.h1>

        <motion.p variants={fadeUp} className="mt-6 font-display text-xl tracking-[0.22em] text-white sm:text-2xl">
          TALACHUTLA HASINI
        </motion.p>

        <motion.p variants={fadeUp} className="mt-4 max-w-md text-base leading-relaxed text-zinc-400">
          Computer Science Engineering student passionate about programming, emerging technologies, and continuous learning.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
          <a href="#about" className="btn-primary">Explore My Journey</a>
          <a href="#projects" className="btn-ghost">View Projects</a>
          <a href="#contact" className="btn-ghost">Contact Me</a>
          <a href={site.resumePath} download={site.resumeFileName} className="btn-ghost" aria-label="Download resume (PDF)">
            <Download size={16} aria-hidden="true" /> Download Resume
          </a>
        </motion.div>

        {resume === 'missing' && (
          <p role="note" className="mt-3 max-w-md text-xs text-amber-300/80">
            Resume not found: add the PDF as <code className="rounded bg-white/10 px-1">public/{site.resumeFileName}</code> to enable this download.
          </p>
        )}
      </motion.div>

      {/* 3D — on mobile it sits below the text */}
      <div className="relative h-[380px] w-full sm:h-[460px] lg:h-[620px]">
        {ready && (
          <SceneCanvas
            className="h-full w-full"
            label="Interactive 3D digital learning core with orbiting technology nodes: C, Python, Java, HTML, CSS, AI, Cybersecurity, Cloud, Android and Quantum."
            caption="Digital learning core"
            cameraPosition={[0, 0.6, 9.2]}
            fov={45}
          >
            {(env) => <HeroScene {...env} />}
          </SceneCanvas>
        )}
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-zinc-500 md:flex">
        Scroll
        <span className="h-10 w-px bg-gradient-to-b from-zinc-500 to-transparent" />
      </div>
    </section>
  )
}
