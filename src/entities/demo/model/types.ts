export interface Demo {
  slug: string
  title: string
  description: string
  tags: string[]
  featured: boolean
  demoUrl: string
  githubUrl: string
  imageUrl: string
  category: string
}

export interface DemoDetail extends Demo {
  longDescription: string
  features: string[]
  techStack: string[]
  screenshots: string[]
  createdAt: string
  status: "live" | "beta" | "archived"
}
