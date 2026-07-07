import type { BusinessProfile } from './types'

/** Un élément du kit de diffusion : un texte prêt à copier, avec contexte d'usage. */
export interface KitItem {
  id: string
  title: string
  hint: string
  content: string
  /** Limite de caractères de la plateforme cible, si pertinente. */
  maxChars?: number
}

export interface KitSection {
  id: string
  title: string
  emoji: string
  items: KitItem[]
}

const clean = (s: string) => s.trim().replace(/\s+/g, ' ')

function fullAddress(p: BusinessProfile): string {
  return [p.street, p.city, p.region, p.postalCode, p.country]
    .filter(Boolean)
    .join(', ')
}

function keywordList(p: BusinessProfile): string[] {
  return p.keywords
    .split(',')
    .map((k) => k.trim())
    .filter(Boolean)
}

function hashtags(p: BusinessProfile): string {
  const base = keywordList(p).map(
    (k) => '#' + k.replace(/[^\p{L}\p{N}]/gu, ''),
  )
  const city = p.city ? ['#' + p.city.replace(/[^\p{L}\p{N}]/gu, '')] : []
  const cat = p.category
    ? ['#' + p.category.split('/')[0].trim().replace(/[^\p{L}\p{N}]/gu, '')]
    : []
  return [...new Set([...base, ...city, ...cat])].slice(0, 10).join(' ')
}

/** Descriptions à 3 longueurs — courte (annuaire), moyenne (fiche), longue (page À propos). */
function buildDescriptions(p: BusinessProfile): KitItem[] {
  const kw = keywordList(p)
  const where = p.city ? ` à ${p.city}` : ''

  const short = clean(
    `${p.name} — ${p.tagline || p.category}${where}. ${
      kw.length ? kw.slice(0, 3).join(', ') + '.' : ''
    }`,
  )

  const medium = clean(
    `${p.name} est une entreprise de ${p.category.toLowerCase()}${where}. ${p.description} ${
      p.website ? `Découvrez-nous sur ${p.website}.` : ''
    }`,
  )

  const long = clean(
    `${p.name}${p.foundedYear ? `, fondée en ${p.foundedYear},` : ''} est votre référence en ${p.category.toLowerCase()}${where}. ${p.description} ${
      kw.length
        ? `Nos spécialités : ${kw.join(', ')}.`
        : ''
    } ${
      p.phone ? `Contactez-nous au ${p.phone}` : ''
    }${p.email ? ` ou par courriel à ${p.email}` : ''}${
      p.phone || p.email ? '.' : ''
    } ${p.website ? `Plus d'informations : ${p.website}` : ''}`,
  )

  return [
    {
      id: 'desc-short',
      title: 'Description courte',
      hint: 'Pour les annuaires avec limite de caractères et les résumés',
      content: short,
      maxChars: 160,
    },
    {
      id: 'desc-medium',
      title: 'Description moyenne',
      hint: 'Pour les fiches Google Business, Bing Places, Facebook',
      content: medium,
      maxChars: 750,
    },
    {
      id: 'desc-long',
      title: 'Description longue',
      hint: 'Pour votre page À propos, LinkedIn, Crunchbase',
      content: long,
    },
  ]
}

function buildBios(p: BusinessProfile): KitItem[] {
  const where = p.city ? ` 📍 ${p.city}` : ''
  const site = p.website ? ` 🔗 ${p.website}` : ''
  const kw = keywordList(p)

  return [
    {
      id: 'bio-instagram',
      title: 'Bio Instagram / TikTok',
      hint: '150 caractères max — emojis inclus',
      content: clean(`${p.tagline || p.category}${where}${site}`).slice(0, 150),
      maxChars: 150,
    },
    {
      id: 'bio-x',
      title: 'Bio X (Twitter)',
      hint: '160 caractères max',
      content: clean(
        `${p.name} · ${p.tagline || p.category}${where}${site}`,
      ).slice(0, 160),
      maxChars: 160,
    },
    {
      id: 'bio-linkedin',
      title: 'Slogan LinkedIn',
      hint: 'Tagline de la page entreprise (120 caractères)',
      content: clean(`${p.tagline || p.category}${where}`).slice(0, 120),
      maxChars: 120,
    },
    {
      id: 'bio-gbp',
      title: 'Description Google Business',
      hint: '750 caractères max — mots-clés au début',
      content: clean(
        `${p.category}${p.city ? ` à ${p.city}` : ''} : ${p.name}. ${p.description} ${
          kw.length ? `Services : ${kw.join(', ')}.` : ''
        }`,
      ).slice(0, 750),
      maxChars: 750,
    },
  ]
}

function buildPosts(p: BusinessProfile): KitItem[] {
  const tags = hashtags(p)
  const site = p.website || 'notre site web'

  return [
    {
      id: 'post-annonce',
      title: 'Post de présentation',
      hint: 'Facebook / LinkedIn / Instagram — épinglez-le en haut de votre profil',
      content: `🎉 ${p.name} est maintenant en ligne partout !\n\n${p.tagline || p.description.slice(0, 120)}\n\n${p.city ? `📍 ${p.city}\n` : ''}${p.website ? `🔗 ${p.website}\n` : ''}${p.phone ? `📞 ${p.phone}\n` : ''}\nSuivez-nous pour ne rien manquer 👇\n\n${tags}`,
    },
    {
      id: 'post-expertise',
      title: "Post d'expertise",
      hint: 'Montrez votre savoir-faire — remplacez [CONSEIL] par un vrai conseil de pro',
      content: `💡 Le saviez-vous ?\n\n[CONSEIL PRATIQUE DE VOTRE DOMAINE — ex. une erreur fréquente que vos clients font et comment l'éviter]\n\nChez ${p.name}, c'est le genre de détail qu'on gère pour vous chaque jour.\n\nDes questions ? Écrivez-nous 👉 ${site}\n\n${tags}`,
    },
    {
      id: 'post-avis',
      title: "Post demande d'avis",
      hint: 'Envoyez aussi cette formulation par courriel/SMS à vos bons clients',
      content: `⭐ Votre avis compte énormément !\n\nSi vous avez aimé votre expérience avec ${p.name}, prenez 30 secondes pour nous laisser un avis Google — ça aide d'autres personnes${p.city ? ` de ${p.city}` : ''} à nous découvrir.\n\nMerci mille fois 🙏\n\n${tags}`,
    },
    {
      id: 'post-offre',
      title: 'Post promotion',
      hint: "Gabarit d'offre — remplacez [OFFRE] par votre promotion réelle",
      content: `🔥 [OFFRE — ex. 15% de rabais cette semaine / consultation gratuite / 2 pour 1]\n\nChez ${p.name}, ${p.tagline ? p.tagline.toLowerCase() : 'on vous gâte'}.\n\n⏳ Offre limitée — réservez maintenant :\n${p.phone ? `📞 ${p.phone}\n` : ''}${p.website ? `🔗 ${p.website}\n` : ''}\n${tags}`,
    },
    {
      id: 'post-hashtags',
      title: 'Banque de hashtags',
      hint: 'À coller sous vos publications Instagram / TikTok',
      content: tags,
    },
  ]
}

/** JSON-LD Schema.org — à coller dans le <head> du site de l'entreprise. */
function buildJsonLd(p: BusinessProfile): KitItem[] {
  const sameAs = Object.values(p.socials).filter(Boolean)
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: p.name,
    description: clean(p.description),
    ...(p.website && { url: p.website }),
    ...(p.phone && { telephone: p.phone }),
    ...(p.email && { email: p.email }),
    ...(p.foundedYear && { foundingDate: p.foundedYear }),
    ...((p.street || p.city) && {
      address: {
        '@type': 'PostalAddress',
        ...(p.street && { streetAddress: p.street }),
        ...(p.city && { addressLocality: p.city }),
        ...(p.region && { addressRegion: p.region }),
        ...(p.postalCode && { postalCode: p.postalCode }),
        ...(p.country && { addressCountry: p.country }),
      },
    }),
    ...(sameAs.length && { sameAs }),
  }

  return [
    {
      id: 'jsonld',
      title: 'Données structurées (JSON-LD)',
      hint: "À coller dans le <head> de votre site — Google comprendra exactement qui vous êtes",
      content: `<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n</script>`,
    },
    {
      id: 'nap',
      title: 'Fiche NAP standard',
      hint: 'Nom / Adresse / Téléphone — utilisez EXACTEMENT ce format partout (la cohérence booste le SEO local)',
      content: [
        p.name,
        fullAddress(p),
        p.phone,
        p.email,
        p.website,
      ]
        .filter(Boolean)
        .join('\n'),
    },
  ]
}

function buildPitch(p: BusinessProfile): KitItem[] {
  return [
    {
      id: 'pitch',
      title: 'Pitch éclair (30 secondes)',
      hint: 'Pour vos courriels de présentation, messages LinkedIn, réseautage',
      content: clean(
        `Bonjour ! Je représente ${p.name}, ${p.tagline ? p.tagline.toLowerCase() : `une entreprise de ${p.category.toLowerCase()}`}${p.city ? ` basée à ${p.city}` : ''}. ${p.description.split('.')[0]}. J'aimerais vous en dire plus — avez-vous 15 minutes cette semaine ?`,
      ),
    },
    {
      id: 'signature',
      title: 'Signature courriel',
      hint: 'Chaque courriel envoyé devient une mini-publicité',
      content: [
        `${p.name}${p.tagline ? ` — ${p.tagline}` : ''}`,
        p.phone ? `📞 ${p.phone}` : '',
        p.website ? `🌐 ${p.website}` : '',
        fullAddress(p) ? `📍 ${fullAddress(p)}` : '',
      ]
        .filter(Boolean)
        .join('\n'),
    },
  ]
}

export function generateKit(p: BusinessProfile): KitSection[] {
  return [
    {
      id: 'descriptions',
      title: 'Descriptions officielles',
      emoji: '📝',
      items: buildDescriptions(p),
    },
    { id: 'bios', title: 'Bios réseaux sociaux', emoji: '💬', items: buildBios(p) },
    { id: 'posts', title: 'Posts prêts à publier', emoji: '📣', items: buildPosts(p) },
    { id: 'seo', title: 'SEO & données structurées', emoji: '🔍', items: buildJsonLd(p) },
    { id: 'pitch', title: 'Pitch & signature', emoji: '🤝', items: buildPitch(p) },
  ]
}
