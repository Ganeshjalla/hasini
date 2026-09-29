import {
  Atom, Award, BrainCircuit, Briefcase, Cloud, Code2, Coffee, Globe, Palette,
  Puzzle, ShieldCheck, Smartphone, Table2, Terminal, type LucideIcon,
} from 'lucide-react'
import type { IconKey } from '../../data/skills'

const map: Record<IconKey, LucideIcon> = {
  code: Code2,
  terminal: Terminal,
  coffee: Coffee,
  globe: Globe,
  palette: Palette,
  table: Table2,
  briefcase: Briefcase,
  puzzle: Puzzle,
  brain: BrainCircuit,
  shield: ShieldCheck,
  smartphone: Smartphone,
  atom: Atom,
  award: Award,
  cloud: Cloud,
}

export function Icon({ name, className, size = 20 }: { name: IconKey; className?: string; size?: number }) {
  const C = map[name]
  return <C aria-hidden="true" className={className} size={size} strokeWidth={1.6} />
}
