export interface Project {
  id: string
  title: string
  category: string
  summary: string
  description: string
  technologies: string[]
  features: string[]
  concept: string
  architectureLabel: string
  architecture: string[]
  visual: 'url-reader' | 'mental-health'
  accent: 'cyan' | 'violet'
  /** Only add real URLs. Buttons are hidden when these are empty. */
  liveUrl?: string
  githubUrl?: string
  /** Honest note shown when details have not been provided. */
  note?: string
}

export const projects: Project[] = [
  {
    id: 'java-url-reader',
    title: 'Java URL Content Reader',
    category: 'Networking Project',
    summary: 'Reads and processes content from URLs.',
    description: 'A Java-based networking project designed to read and process content from URLs.',
    technologies: ['Java'],
    features: ['URL input', 'Network communication', 'Content retrieval', 'Java-based implementation'],
    concept:
      'The program takes a URL, communicates over the network to fetch what lives at that address, and reads the returned content so it can be displayed.',
    architectureLabel: 'How the reader works',
    architecture: ['User', 'URL input', 'Java application', 'Network request', 'URL content', 'Content display'],
    visual: 'url-reader',
    accent: 'cyan',
  },
  {
    id: 'mental-health-analyser',
    title: 'Mental Health Analyser and Maintenance System',
    category: 'Analysis & Data Management Project',
    summary: 'Analysing and maintaining mental-health-related information.',
    description: 'A project focused on analysing and maintaining information related to mental health.',
    technologies: [],
    features: [],
    concept:
      'A general overview of the flow from user input to a result. This is an information-management project, not a medical tool: it does not diagnose, treat, or replace professional care.',
    architectureLabel: 'General flow',
    architecture: ['User input', 'Application', 'Analysis', 'Data', 'Result'],
    visual: 'mental-health',
    accent: 'violet',
    note: 'Detailed features and technologies have not been added yet. This general flow is illustrative, not a description of a specific backend.',
  },
]
