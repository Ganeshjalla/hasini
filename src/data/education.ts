export interface EducationEntry {
  id: string
  period: string
  title: string
  institution?: string
  score?: string
  prominent?: boolean
}

export const education: EducationEntry[] = [
  { id: 'ssc', period: '2022', title: 'SSC', score: '94%' },
  { id: 'inter', period: '2024', title: 'Intermediate', score: '90%' },
  {
    id: 'btech',
    period: '2024 – 2028',
    title: 'B.Tech — Computer Science & Engineering',
    institution: 'Lendi Institute',
    prominent: true,
  },
]

export const learningPath = ['Learning', 'Practice', 'Projects', 'Career'] as const
