/** Profil d'entreprise saisi une seule fois — la source de toute la diffusion. */
export interface BusinessProfile {
  name: string
  tagline: string
  category: string
  description: string
  keywords: string // séparés par des virgules
  website: string
  email: string
  phone: string
  street: string
  city: string
  region: string
  postalCode: string
  country: string
  foundedYear: string
  socials: {
    facebook: string
    instagram: string
    linkedin: string
    x: string
    youtube: string
    tiktok: string
  }
}

export const EMPTY_PROFILE: BusinessProfile = {
  name: '',
  tagline: '',
  category: '',
  description: '',
  keywords: '',
  website: '',
  email: '',
  phone: '',
  street: '',
  city: '',
  region: '',
  postalCode: '',
  country: 'Canada',
  foundedYear: '',
  socials: {
    facebook: '',
    instagram: '',
    linkedin: '',
    x: '',
    youtube: '',
    tiktok: '',
  },
}

export const CATEGORIES = [
  'Restaurant / Café',
  'Commerce de détail',
  'Services professionnels',
  'Santé / Bien-être',
  'Construction / Rénovation',
  'Beauté / Esthétique',
  'Technologie / SaaS',
  'Transport / Livraison',
  'Immobilier',
  'Éducation / Formation',
  'Arts / Divertissement',
  'Tourisme / Hébergement',
  'Finance / Assurance',
  'Automobile',
  'Autre',
] as const

export type PlatformStatus = 'todo' | 'submitted' | 'live' | 'skipped'

export type PlatformCategory =
  | 'essentiel'
  | 'social'
  | 'avis'
  | 'annuaire'
  | 'local'
  | 'tech'

export interface Platform {
  id: string
  name: string
  category: PlatformCategory
  /** Lien direct vers la page d'ajout/inscription de l'entreprise. */
  submitUrl: string
  description: string
  free: boolean
  /** Poids dans le score de visibilité (1 = utile, 3 = incontournable). */
  impact: 1 | 2 | 3
  /** Étiquettes de pertinence: 'all' ou catégories d'entreprise ciblées. */
  bestFor?: string[]
  /** 'global' | 'canada' | 'quebec' | 'usa' | 'europe' */
  region: string
}
