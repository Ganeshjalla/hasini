import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useActiveSection } from '../hooks/useActiveSection'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const

const ids = links.map((l) => l.id)

export default function Navbar() {
  const active = useActiveSection(ids)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3">
      <div className={`w-full transition-all duration-500 ${scrolled ? 'max-w-4xl' : 'max-w-6xl'}`}>
        <nav
          aria-label="Primary"
          className={`glass flex items-center justify-between rounded-full px-4 transition-all duration-500 ${scrolled ? 'py-1.5' : 'py-2.5'}`}
        >
          <a href="#home" aria-label="Talachutla Hasini — home" className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 font-display text-sm font-bold text-white transition hover:border-cyan/60">
            TH
          </a>

          <LayoutGroup id="nav">
            <ul className="hidden items-center gap-0.5 lg:flex">
              {links.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    aria-current={active === l.id ? 'true' : undefined}
                    className={`relative block rounded-full px-3 py-1.5 text-sm transition-colors ${active === l.id ? 'text-white' : 'text-zinc-400 hover:text-white'}`}
                  >
                    {active === l.id && (
                      <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-white/15" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                    )}
                    <span className="relative">{l.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </LayoutGroup>

          <div className="flex items-center gap-2">
            <a href="#contact" className="btn-primary hidden !py-2 lg:inline-flex">
              Let&apos;s Connect
            </a>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="glass mt-2 rounded-3xl p-3 lg:hidden"
            >
              <ul className="flex flex-col">
                {links.map((l) => (
                  <li key={l.id}>
                    <a
                      href={`#${l.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === l.id ? 'true' : undefined}
                      className={`block rounded-2xl px-4 py-3 text-base ${active === l.id ? 'bg-white/10 text-white' : 'text-zinc-300'}`}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
                <li className="p-1 pt-2">
                  <a href="#contact" onClick={() => setOpen(false)} className="btn-primary w-full">
                    Let&apos;s Connect
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
