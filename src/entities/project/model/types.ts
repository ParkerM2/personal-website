export interface Project {
  slug: string
  title: string
  description: string
  tags: string[]
  githubUrl: string
}

export interface ProjectDetail extends Project {
  tagline: string
  license: string
  language: string
  createdAt: string
  features: string[]
  techStack: string[]
  screenshots: string[]
}
