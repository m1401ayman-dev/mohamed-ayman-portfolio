export type ProjectCategory =
  | 'medical'
  | 'residential'
  | 'commercial'
  | 'education'
  | 'mixed-use'
  | 'training'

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
  category: 'render' | 'hvac' | 'chw' | 'bim' | 'plumbing' | 'vrv'
  size?: 'lg' | 'md' | 'sm'
}


export interface ProjectReviewSnapshot {
  label: string
  testName: string
  capturedAtISO: string
  total: number
  open: number
  closed: number
  resolved: number
  approved: number
  image: string
}

export interface CoordinationMetric {
  value: string
  label: string
  note: string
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
  latest?: boolean
  /** Index grouping: 'main' (default) = major projects; 'remote' = smaller remote/freelance jobs; 'training' = hidden from the index. */
  tier?: 'main' | 'remote' | 'training'
  /** Low-resolution cover: render as a framed plate at (at most) 2x native size instead of full-bleed. */
  coverPlate?: { width: number; height: number }
  /** Project-specific lessons; the "Lessons learned" section is shown only when this is filled in. */
  lessons?: string[]
  coordinationSnapshot?: CoordinationMetric[]
  reviewSnapshots?: ProjectReviewSnapshot[]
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
