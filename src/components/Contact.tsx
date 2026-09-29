import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { Reveal, RevealLines } from './ui/Reveal'
import ContactForm from './ContactForm'
import { site } from '../config/site'

export default function Contact() {
  const info = [
    { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: Phone, label: 'Phone', value: site.phone, href: site.phoneHref },
    { icon: MapPin, label: 'Location', value: site.location },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-pad">
      <h2 id="contact-title" className="sr-only">Contact</h2>
      <RevealLines as="p" className="display text-[clamp(3rem,9vw,7.5rem)]" lines={["LET'S", 'CONNECT.']} />
      <Reveal>
        <p className="mt-6 max-w-xl text-lg text-zinc-400">Always open to learning, collaborating, and exploring new opportunities.</p>
      </Reveal>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal>
          <ul className="space-y-6">
            {info.map(({ icon: I, label, value, href }) => (
              <li key={label} className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/12 bg-white/5 text-cyan"><I size={18} aria-hidden="true" /></span>
                <div>
                  <p className="text-xs text-zinc-500">{label}</p>
                  {href ? <a href={href} className="break-all text-lg text-white transition hover:text-cyan">{value}</a> : <p className="text-lg text-white">{value}</p>}
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href={`mailto:${site.email}`} className="btn-primary"><Mail size={16} aria-hidden="true" /> Email Me</a>
            <a href={site.phoneHref} className="btn-ghost"><Phone size={16} aria-hidden="true" /> Call Me</a>
            {site.social.linkedin && (
              <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost"><Linkedin size={16} aria-hidden="true" /> LinkedIn</a>
            )}
            {site.social.github && (
              <a href={site.social.github} target="_blank" rel="noopener noreferrer" className="btn-ghost"><Github size={16} aria-hidden="true" /> GitHub</a>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
