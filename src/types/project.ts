export type ProjectCategory =
  | 'medical'
  | 'residential'
  | 'commercial'
  | 'education'
  | 'mixed-use'
  | 'training'
  | 'automation'

export interface ProjectMeta {
  client?: string
  contractor?: string
  consultant?: string
  developer?: string
  location: string
  country: string
  year: string
  status: 'completed' | 'in-progress'
  scale?: string
}

export interface ProjectStat {
  value: string
  label: string
}

export interface ScopeItem {
  icon: string
  title: string
  description: string
}

export interface GalleryImage {
  src: string
  caption: string
  category: 'render' | 'hvac' | 'chw' | 'bim' | 'plumbing' | 'vrv' | 'automation'
  size?: 'lg' | 'md' | 'sm'
}

export interface Project {
  slug: string
  name: string
  shortName: string
  category: ProjectCategory
  tags: string[]
  cover: string
  meta: ProjectMeta
  overview: string
  role: string
  challenges: string[]
  solutions: string[]
  deliverables: string[]
  stats: ProjectStat[]
  scope: ScopeItem[]
  gallery: GalleryImage[]
  featured?: boolean
}

export interface Service {
  slug: string
  number: string
  icon: string
  title: string
  description: string
  longDescription: string
  items: string[]
  relatedProjectSlugs: string[]
}
