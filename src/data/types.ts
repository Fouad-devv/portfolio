export type Localized<T> = { fr: T; en: T }

export type Category = "fullstack" | "ai" | "optimization" | "iot" | "data" | "web"
export type Visibility = "public" | "private"

export interface ArchNode {
  id: string
  label: string
  type?: "service" | "db" | "external" | "client" | "infra"
  edges?: string[]
}

export interface Project {
  slug: string
  title: Localized<string>
  subtitle: Localized<string>
  context: Localized<string>
  year?: string
  categories: Category[]
  summary: Localized<string>
  highlights: Localized<string[]>
  architecture?: ArchNode[]
  stack: string[]
  links: { repo?: string; live?: string }
  visibility: Visibility
  featured: boolean
  cover: string
  screenshots?: string[]
}

export interface Experience {
  id: string
  type: "work" | "education" | "association"
  title: Localized<string>
  org: Localized<string>
  location: Localized<string>
  period: Localized<string>
  description: Localized<string[]>
  badge?: Localized<string>
  stack?: string[]
}

export interface SkillGroup {
  id: string
  label: Localized<string>
  skills: Skill[]
}

export interface Skill {
  name: string
  icon?: string
}
