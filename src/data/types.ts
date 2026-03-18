export type AgeRange =
  | 'infant'     // 0–6 months
  | 'baby'       // 6–12 months
  | 'toddler'    // 1–3 years
  | 'preschool'  // 3–5 years
  | 'school-age' // 5+
  | 'all-ages'

export type EventCategory =
  | 'fitness'
  | 'arts'
  | 'music'
  | 'storytime'
  | 'outdoor'
  | 'community'
  | 'classes'
  | 'sports'

export type ResourceCategory =
  | 'classes-activities'
  | 'birthday-venues'
  | 'pediatricians-health'
  | 'playgrounds-parks'
  | 'baby-gear'
  | 'restaurants-cafes'
  | 'childcare'

export interface Event {
  id: string
  title: string
  venue: string
  address: string
  date: string
  time: string
  description: string
  ageRanges: AgeRange[]
  category: EventCategory
  price: string
  recurring?: string
  link?: string
  featured?: boolean
}

export interface Resource {
  id: string
  name: string
  category: ResourceCategory
  description: string
  address: string
  neighborhood: string
  ageRanges: AgeRange[]
  website?: string
  phone?: string
  tags: string[]
  featured?: boolean
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  date: string
  author: string
  category: string
  readTime: string
  content: string
  coverColor: string
  coverAccent: string
  ageRanges?: AgeRange[]
  featured?: boolean
}
