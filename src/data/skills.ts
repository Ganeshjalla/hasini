export type IconKey =
  | 'code' | 'terminal' | 'coffee' | 'globe' | 'palette' | 'table' | 'briefcase'
  | 'puzzle' | 'brain' | 'shield' | 'smartphone' | 'atom' | 'award' | 'cloud'

export type SkillCategoryId = 'languages' | 'web' | 'tools' | 'problem' | 'interests'

export interface Skill {
  id: string
  name: string
  description: string
  category: SkillCategoryId
  icon: IconKey
  /** Shown as a node in the 3D technology constellation. */
  constellation?: boolean
}

export interface SkillCategory {
  id: SkillCategoryId
  title: string
  blurb: string
}

export const skillCategories: SkillCategory[] = [
  { id: 'languages', title: 'Programming Languages', blurb: 'The languages I am learning with.' },
  { id: 'web', title: 'Web Technologies', blurb: 'The building blocks of the web.' },
  { id: 'tools', title: 'Tools', blurb: 'Everyday tools for academic work.' },
  { id: 'problem', title: 'Problem Solving', blurb: 'Thinking before typing.' },
  { id: 'interests', title: 'Emerging Technology Interests', blurb: 'Areas I am exploring next.' },
]

export const skills: Skill[] = [
  {
    id: 'c',
    name: 'C',
    category: 'languages',
    icon: 'terminal',
    constellation: true,
    description: 'Foundational programming language for learning core concepts and logic.',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'languages',
    icon: 'code',
    constellation: true,
    description: 'Programming language used for learning programming concepts and problem solving.',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'languages',
    icon: 'coffee',
    constellation: true,
    description: 'Object-oriented programming language currently part of my technical learning journey.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'web',
    icon: 'globe',
    constellation: true,
    description: 'Markup language used to structure the content of web pages.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'web',
    icon: 'palette',
    constellation: true,
    description: 'Styling language used for layout and visual design on the web.',
  },
  {
    id: 'excel',
    name: 'MS Excel',
    category: 'tools',
    icon: 'table',
    description: 'Spreadsheet tool for organising and working with data.',
  },
  {
    id: 'office',
    name: 'Basic Office Tools',
    category: 'tools',
    icon: 'briefcase',
    description: 'Everyday office software used for academic work.',
  },
  {
    id: 'problem-solving',
    name: 'Problem Solving Basics',
    category: 'problem',
    icon: 'puzzle',
    description: 'Breaking problems into clear steps and applying programming logic.',
  },
  {
    id: 'ai',
    name: 'AI',
    category: 'interests',
    icon: 'brain',
    constellation: true,
    description: 'Emerging technology I am exploring, including an AWS Generative AI certification.',
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity',
    category: 'interests',
    icon: 'shield',
    constellation: true,
    description: 'Technology area I am exploring, supported by a Cybersecurity certification.',
  },
  {
    id: 'android',
    name: 'Android',
    category: 'interests',
    icon: 'smartphone',
    constellation: true,
    description: 'Mobile technology I am learning about, supported by a Google Android certification.',
  },
  {
    id: 'quantum',
    name: 'Quantum Computing',
    category: 'interests',
    icon: 'atom',
    constellation: true,
    description: 'Emerging field I am exploring, supported by a Quantum Computing certification.',
  },
]

/** Nodes orbiting the hero "Digital Learning Core". */
export interface OrbitTech {
  label: string
  desc: string
}

export const orbitTech: OrbitTech[] = [
  { label: 'C', desc: 'Programming language' },
  { label: 'Python', desc: 'Programming language' },
  { label: 'Java', desc: 'Programming language' },
  { label: 'HTML', desc: 'Web technology' },
  { label: 'CSS', desc: 'Web technology' },
  { label: 'AI', desc: 'Emerging technology' },
  { label: 'Cybersecurity', desc: 'Technology area' },
  { label: 'Cloud', desc: 'Technology area' },
  { label: 'Android', desc: 'Technology area' },
  { label: 'Quantum', desc: 'Emerging technology' },
]
