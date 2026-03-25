export interface Project {
  slug: string
  title: string
  description: string
  tags: string[]
  featured: boolean
  demoUrl: string
  githubUrl: string
  imageUrl: string
}

export interface ProjectDetail extends Project {
  tagline: string
  stars: number
  commits: number
  license: string
  language: string
  createdAt: string
  lastUpdated: string
  latestRelease: string | null
  status: string
  features: string[]
  techStack: string[]
  architecture: string
  screenshots: string[]
}
