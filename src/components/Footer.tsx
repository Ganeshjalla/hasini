import { site } from '../config/site'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-950">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-display text-lg font-semibold tracking-[0.18em] text-white">TALACHUTLA HASINI</p>
          <p className="mt-2 text-sm text-zinc-400">{site.role}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} className="text-zinc-300 transition hover:text-cyan">{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="text-sm text-zinc-400">
          <a href={`mailto:${site.email}`} className="break-all text-zinc-300 hover:text-cyan">{site.email}</a>
          <p className="mt-1">{site.locationShort}</p>
        </div>
      </div>
      <p className="border-t border-white/5 py-5 text-center text-xs text-zinc-500">© 2026 Talachutla Hasini</p>
    </footer>
  )
}
