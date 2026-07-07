import type { BusinessProfile } from './types'

/**
 * Scanner de site : récupère le HTML d'une URL et en extrait un profil
 * d'entreprise pré-rempli (métadonnées, JSON-LD, liens sociaux, contacts).
 * Tourne 100% dans le navigateur via des proxys CORS publics.
 */

export interface ScanResult {
  profile: Partial<BusinessProfile>
  /** Champs détectés, pour le résumé affiché à l'utilisateur. */
  found: string[]
}

// Proxys CORS essayés dans l'ordre (les sites bloquent le fetch direct).
const PROXIES: ((url: string) => string)[] = [
  (u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
  (u) => `https://corsproxy.io/?url=${encodeURIComponent(u)}`,
]

export function normalizeUrl(input: string): string {
  const trimmed = input.trim()
  if (!trimmed) return ''
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
}

async function fetchWithTimeout(url: string, ms: number): Promise<Response> {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), ms)
  try {
    return await fetch(url, { signal: ctrl.signal })
  } finally {
    clearTimeout(timer)
  }
}

export async function fetchSiteHtml(url: string): Promise<string> {
  let lastError: unknown = null
  for (const proxy of PROXIES) {
    try {
      const res = await fetchWithTimeout(proxy(url), 15000)
      if (!res.ok) continue
      const text = await res.text()
      // Un vrai document, pas une page d'erreur de proxy.
      if (text.length > 200 && /<\s*(html|head|body|title|meta)/i.test(text)) {
        return text
      }
    } catch (e) {
      lastError = e
    }
  }
  throw new Error(
    `Impossible de lire le site (${lastError instanceof Error ? lastError.message : 'proxys indisponibles'})`,
  )
}

function meta(doc: Document, name: string): string {
  return (
    doc
      .querySelector(`meta[property="${name}"], meta[name="${name}"]`)
      ?.getAttribute('content')
      ?.trim() ?? ''
  )
}

/**
 * Extrait le premier objet JSON-LD décrivant l'entreprise. Schema.org a des
 * dizaines de sous-types (AutoRepair, Dentist, Bakery…) : plutôt que de tous
 * les lister, on prend tout objet typé qui porte un nom + adresse/téléphone,
 * en excluant les types qui ne décrivent pas l'entité elle-même.
 */
function extractJsonLd(doc: Document): Record<string, unknown> | null {
  const NOT_THE_BUSINESS =
    /^(article|blogposting|newsarticle|breadcrumblist|website|webpage|faqpage|product|event|person|itemlist|searchaction|review)$/i
  let fallback: Record<string, unknown> | null = null

  for (const script of doc.querySelectorAll(
    'script[type="application/ld+json"]',
  )) {
    try {
      const parsed = JSON.parse(script.textContent ?? '') as unknown
      const candidates = Array.isArray(parsed)
        ? parsed
        : [parsed, ...(((parsed as Record<string, unknown>)?.['@graph'] as unknown[]) ?? [])]
      for (const raw of candidates) {
        const item = raw as Record<string, unknown>
        const type = String(item?.['@type'] ?? '')
        if (!type || NOT_THE_BUSINESS.test(type)) continue
        // Cible idéale : un nom + une adresse ou un téléphone.
        if (item.name && (item.address || item.telephone)) return item
        // Sinon, on garde le premier objet nommé comme plan B.
        if (!fallback && item.name) fallback = item
      }
    } catch {
      /* JSON-LD invalide : on ignore */
    }
  }
  return fallback
}

const SOCIAL_PATTERNS: [keyof BusinessProfile['socials'], RegExp][] = [
  ['facebook', /facebook\.com\/(?!sharer|share|plugins)[\w.\-/]+/i],
  ['instagram', /instagram\.com\/[\w.\-/]+/i],
  ['linkedin', /linkedin\.com\/(company|in)\/[\w.\-/]+/i],
  ['x', /(?:twitter|x)\.com\/(?!intent|share)[\w.\-/]+/i],
  ['youtube', /youtube\.com\/(@[\w.\-]+|channel\/[\w-]+|c\/[\w.\-]+)/i],
  ['tiktok', /tiktok\.com\/@[\w.\-]+/i],
]

export function extractProfile(html: string, url: string): ScanResult {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const jsonLd = extractJsonLd(doc)
  const profile: Partial<BusinessProfile> = {}
  const found: string[] = []

  // — Nom : JSON-LD > og:site_name > <title> (avant le séparateur)
  const rawTitle = doc.querySelector('title')?.textContent?.trim() ?? ''
  const titleParts = rawTitle.split(/\s*[|–—·]\s*|\s+-\s+/)
  const name =
    (jsonLd?.name as string) || meta(doc, 'og:site_name') || titleParts[0] || ''
  if (name) {
    profile.name = name.slice(0, 100)
    found.push('nom')
  }

  // — Slogan : suite du <title>
  if (titleParts.length > 1 && titleParts[1].length > 3) {
    profile.tagline = titleParts.slice(1).join(' — ').slice(0, 140)
    found.push('slogan')
  }

  // — Description
  const description =
    (jsonLd?.description as string) ||
    meta(doc, 'description') ||
    meta(doc, 'og:description')
  if (description) {
    profile.description = description.slice(0, 800)
    found.push('description')
  }

  // — Mots-clés
  const keywords = meta(doc, 'keywords')
  if (keywords) {
    profile.keywords = keywords.split(',').slice(0, 8).join(', ')
    found.push('mots-clés')
  }

  // — Courriel : mailto > regex dans le texte
  const mailto = doc
    .querySelector('a[href^="mailto:"]')
    ?.getAttribute('href')
    ?.replace(/^mailto:/i, '')
    .split('?')[0]
  const emailMatch =
    mailto || html.match(/[\w.+-]+@[\w-]+\.[\w.]{2,}/)?.[0] || ''
  if (emailMatch && !/example|sentry|schema|@2x|\.(png|jpg|svg|webp)$/i.test(emailMatch)) {
    profile.email = emailMatch
    found.push('courriel')
  }

  // — Téléphone : tel: > JSON-LD
  const tel =
    doc
      .querySelector('a[href^="tel:"]')
      ?.getAttribute('href')
      ?.replace(/^tel:/i, '') ||
    (jsonLd?.telephone as string) ||
    ''
  if (tel) {
    profile.phone = tel.trim()
    found.push('téléphone')
  }

  // — Adresse (JSON-LD PostalAddress)
  const address = jsonLd?.address as Record<string, string> | undefined
  if (address && typeof address === 'object') {
    if (address.streetAddress) profile.street = address.streetAddress
    if (address.addressLocality) profile.city = address.addressLocality
    if (address.addressRegion) profile.region = address.addressRegion
    if (address.postalCode) profile.postalCode = address.postalCode
    if (address.addressCountry)
      profile.country = String(address.addressCountry)
    if (address.streetAddress || address.addressLocality) found.push('adresse')
  }

  // — Réseaux sociaux : liens de la page + sameAs du JSON-LD
  const sameAs = ([] as string[]).concat((jsonLd?.sameAs as string[]) ?? [])
  const hrefs = [
    ...Array.from(doc.querySelectorAll('a[href]')).map(
      (a) => a.getAttribute('href') ?? '',
    ),
    ...sameAs,
  ]
  const socials: Partial<BusinessProfile['socials']> = {}
  for (const [key, pattern] of SOCIAL_PATTERNS) {
    const match = hrefs.find((h) => pattern.test(h))
    if (match) {
      const m = match.match(pattern)
      if (m) socials[key] = `https://${m[0].replace(/\/+$/, '')}`
    }
  }
  if (Object.keys(socials).length) {
    profile.socials = { ...socials } as BusinessProfile['socials']
    found.push(`${Object.keys(socials).length} réseau(x) social(aux)`)
  }

  profile.website = url
  return { profile, found }
}

export async function scanWebsite(input: string): Promise<ScanResult> {
  const url = normalizeUrl(input)
  const html = await fetchSiteHtml(url)
  return extractProfile(html, url)
}
