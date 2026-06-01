export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  tags: string[]
  image: string
  links: {
    github?: string
    live?: string
  }
}
