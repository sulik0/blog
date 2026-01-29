// Blog types
export interface Post {
  id: string
  slug: string
  title: string
  content: string
  excerpt: string
  category: string
  tags: string[]
  author: string
  publishedAt: string
  updatedAt: string
  published: boolean
  readingTime: number
}

export interface Comment {
  id: string
  postId: string
  author: string
  email: string
  content: string
  createdAt: string
  approved: boolean
}

export interface Category {
  name: string
  slug: string
  count: number
}

export interface Tag {
  name: string
  slug: string
  count: number
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  subject: string
  message: string
  createdAt: string
  read: boolean
}

export interface SiteConfig {
  title: string
  description: string
  author: string
  email: string
  social: {
    twitter?: string
    github?: string
    linkedin?: string
  }
}
