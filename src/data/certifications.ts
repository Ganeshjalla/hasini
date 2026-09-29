import type { IconKey } from './skills'

export interface Certification {
  id: string
  title: string
  /** Only set when the issuing organisation is known. */
  issuer?: string
  category: string
  icon: IconKey
  /** Add a real URL here to turn the card into a link. Never invent one. */
  url?: string
}

export const certifications: Certification[] = [
  { id: 'nptel-cpp', title: 'NPTEL — C++', issuer: 'NPTEL', category: 'Programming', icon: 'terminal' },
  { id: 'aws-genai', title: 'AWS — Generative AI', issuer: 'AWS', category: 'Cloud & AI', icon: 'cloud' },
  { id: 'google-android', title: 'Google — Android', issuer: 'Google', category: 'Mobile development', icon: 'smartphone' },
  { id: 'cybersecurity', title: 'Cybersecurity', category: 'Security', icon: 'shield' },
  { id: 'quantum', title: 'Quantum Computing', category: 'Emerging technology', icon: 'atom' },
]
