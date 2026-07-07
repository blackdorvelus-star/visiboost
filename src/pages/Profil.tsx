import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { CATEGORIES, EMPTY_PROFILE } from '../lib/types'
import type { BusinessProfile } from '../lib/types'
import { loadProfile, saveProfile } from '../lib/storage'
import { normalizeUrl, scanWebsite } from '../lib/scanner'

const inputClass =
  'w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100 placeholder-slate-500 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500'

const labelClass = 'mb-1 block text-sm font-medium text-slate-300'

interface StepProps {
  profile: BusinessProfile
  set: (patch: Partial<BusinessProfile>) => void
}

function StepIdentite({ profile, set }: StepProps) {
  return (
    <div className="space-y-4">
      <div>
        <label className={labelClass}>Nom de l'entreprise *</label>
        <input
          className={inputClass}
          value={profile.name}
          onChange={(e) => set({ name: e.target.value })}
          placeholder="Ex. Boulangerie Chez Marie"
        />
      </div>
      <div>
        <label className={labelClass}>Slogan / phrase d'accroche</label>
        <input
          className={inputClass}
          value={profile.tagline}
          onChange={(e) => set({ tagline: e.target.value })}
          placeholder="Ex. Le pain artisanal qui réveille le quartier"
        />
      </div>
      <div>
        <label className={labelClass}>Catégorie *</label>
        <select
          className={inputClass}
          value={profile.category}
          onChange={(e) => set({ category: e.target.value })}
        >
          <option value="">Choisir…</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className={labelClass}>Description de votre entreprise *</label>
        <textarea
          className={inputClass}
          rows={4}
          value={profile.description}
          onChange={(e) => set({ description: e.target.value })}
          placeholder="Décrivez ce que vous faites, pour qui, et ce qui vous rend unique. 2-4 phrases suffisent — on s'occupe du reste."
        />
      </div>
      <div>
        <label className={labelClass}>
          Mots-clés / services (séparés par des virgules)
        </label>
        <input
          className={inputClass}
          value={profile.keywords}
          onChange={(e) => set({ keywords: e.target.value })}
          placeholder="Ex. pain au levain, viennoiseries, gâteaux sur mesure"
        />
      </div>
      <div>
        <label className={labelClass}>Année de fondation</label>
        <input
          className={inputClass}
          value={profile.foundedYear}
          onChange={(e) => set({ foundedYear: e.target.value })}
          placeholder="Ex. 2019"
        />
      </div>
    </div>
  )
}

function StepCoordonnees({ profile, set }: StepProps) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Site web</label>
          <input
            className={inputClass}
            value={profile.website}
            onChange={(e) => set({ website: e.target.value })}
            placeholder="https://…"
          />
        </div>
        <div>
          <label className={labelClass}>Courriel</label>
          <input
            className={inputClass}
            value={profile.email}
            onChange={(e) => set({ email: e.target.value })}
            placeholder="contact@…"
          />
        </div>
      </div>
      <div>
        <label className={labelClass}>Téléphone</label>
        <input
          className={inputClass}
          value={profile.phone}
          onChange={(e) => set({ phone: e.target.value })}
          placeholder="Ex. 514 555-0123"
        />
      </div>
      <div>
        <label className={labelClass}>Adresse (rue)</label>
        <input
          className={inputClass}
          value={profile.street}
          onChange={(e) => set({ street: e.target.value })}
          placeholder="Ex. 123 rue Principale"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className={labelClass}>Ville</label>
          <input
            className={inputClass}
            value={profile.city}
            onChange={(e) => set({ city: e.target.value })}
            placeholder="Ex. Montréal"
          />
        </div>
        <div>
          <label className={labelClass}>Province / région</label>
          <input
            className={inputClass}
            value={profile.region}
            onChange={(e) => set({ region: e.target.value })}
            placeholder="Ex. QC"
          />
        </div>
        <div>
          <label className={labelClass}>Code postal</label>
          <input
            className={inputClass}
            value={profile.postalCode}
            onChange={(e) => set({ postalCode: e.target.value })}
            placeholder="Ex. H2X 1Y6"
          />
        </div>
      </div>
      <div>
        <label className={labelClass}>Pays</label>
        <input
          className={inputClass}
          value={profile.country}
          onChange={(e) => set({ country: e.target.value })}
        />
      </div>
    </div>
  )
}

function StepReseaux({ profile, set }: StepProps) {
  const socials = profile.socials
  const setSocial = (key: keyof BusinessProfile['socials'], value: string) =>
    set({ socials: { ...socials, [key]: value } })

  const fields: [keyof BusinessProfile['socials'], string, string][] = [
    ['facebook', 'Facebook', 'https://facebook.com/…'],
    ['instagram', 'Instagram', 'https://instagram.com/…'],
    ['linkedin', 'LinkedIn', 'https://linkedin.com/company/…'],
    ['x', 'X (Twitter)', 'https://x.com/…'],
    ['youtube', 'YouTube', 'https://youtube.com/@…'],
    ['tiktok', 'TikTok', 'https://tiktok.com/@…'],
  ]

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-400">
        Vos profils existants (laissez vide si vous n'en avez pas encore — la
        page Diffusion vous aidera justement à les créer).
      </p>
      {fields.map(([key, label, placeholder]) => (
        <div key={key}>
          <label className={labelClass}>{label}</label>
          <input
            className={inputClass}
            value={socials[key]}
            onChange={(e) => setSocial(key, e.target.value)}
            placeholder={placeholder}
          />
        </div>
      ))}
    </div>
  )
}

const STEPS = [
  { title: 'Identité', component: StepIdentite },
  { title: 'Coordonnées', component: StepCoordonnees },
  { title: 'Réseaux sociaux', component: StepReseaux },
]

type ScanState =
  | { phase: 'idle' }
  | { phase: 'scanning' }
  | { phase: 'done'; found: string[] }
  | { phase: 'error'; message: string }

export default function Profil() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [profile, setProfile] = useState<BusinessProfile>(
    () => loadProfile() ?? EMPTY_PROFILE,
  )
  const [step, setStep] = useState(0)
  const [scanUrl, setScanUrl] = useState(searchParams.get('url') ?? '')
  const [scan, setScan] = useState<ScanState>({ phase: 'idle' })

  const set = (patch: Partial<BusinessProfile>) =>
    setProfile((p) => ({ ...p, ...patch }))

  const runScan = async (input: string) => {
    if (!input.trim()) return
    setScan({ phase: 'scanning' })
    try {
      const result = await scanWebsite(input)
      // Fusion : le scan remplit sans écraser ce que l'utilisateur a déjà saisi.
      setProfile((p) => ({
        ...p,
        ...Object.fromEntries(
          Object.entries(result.profile).filter(
            ([key, value]) =>
              key !== 'socials' &&
              value &&
              !p[key as keyof BusinessProfile],
          ),
        ),
        socials: {
          ...result.profile.socials,
          ...Object.fromEntries(
            Object.entries(p.socials).filter(([, v]) => v),
          ),
        } as BusinessProfile['socials'],
      }))
      setScan({ phase: 'done', found: result.found })
    } catch (e) {
      setScan({
        phase: 'error',
        message: e instanceof Error ? e.message : 'Erreur inconnue',
      })
    }
  }

  // Scan auto quand on arrive avec ?url=… (depuis la page d'accueil).
  const autoScanned = useRef(false)
  useEffect(() => {
    const fromHome = searchParams.get('url')
    if (fromHome && !autoScanned.current) {
      autoScanned.current = true
      void runScan(fromHome)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const canContinue =
    step > 0 ||
    (profile.name.trim() !== '' &&
      profile.category !== '' &&
      profile.description.trim() !== '')

  const isLast = step === STEPS.length - 1
  const StepComponent = STEPS[step].component

  const next = () => {
    saveProfile(profile)
    if (isLast) {
      navigate('/kit')
    } else {
      setStep(step + 1)
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-bold text-white">Mon profil d'entreprise</h1>
      <p className="mt-2 text-slate-400">
        La seule saisie que vous ferez. Tout le reste est généré à partir d'ici.
      </p>

      {/* Remplissage magique par URL */}
      <div className="mt-6 rounded-2xl border border-boost-500/30 bg-boost-500/5 p-5">
        <h2 className="font-semibold text-white">
          🪄 Remplissage magique
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Vous avez déjà un site web ? Entrez son adresse — on lit votre site
          et on remplit le profil pour vous.
        </p>
        <form
          className="mt-3 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            void runScan(scanUrl)
          }}
        >
          <input
            className={inputClass}
            value={scanUrl}
            onChange={(e) => setScanUrl(e.target.value)}
            placeholder="www.monentreprise.com"
            type="text"
            inputMode="url"
          />
          <button
            type="submit"
            disabled={scan.phase === 'scanning' || !scanUrl.trim()}
            className="shrink-0 rounded-lg bg-boost-500 px-5 py-2 font-semibold text-slate-950 hover:bg-boost-400 disabled:opacity-40"
          >
            {scan.phase === 'scanning' ? 'Analyse…' : 'Analyser'}
          </button>
        </form>
        {scan.phase === 'scanning' && (
          <p className="mt-3 animate-pulse text-sm text-boost-400">
            📡 Lecture de {normalizeUrl(scanUrl)}…
          </p>
        )}
        {scan.phase === 'done' && (
          <p className="mt-3 text-sm text-emerald-400">
            ✓ Détecté : {scan.found.join(', ')}. Vérifiez les champs
            ci-dessous, ajustez au besoin, puis générez votre kit.
          </p>
        )}
        {scan.phase === 'error' && (
          <p className="mt-3 text-sm text-amber-400">
            ⚠ {scan.message}. Pas grave — remplissez les champs à la main
            ci-dessous.
          </p>
        )}
      </div>

      {/* Barre d'étapes */}
      <div className="mt-8 flex gap-2">
        {STEPS.map((s, i) => (
          <button
            key={s.title}
            onClick={() => setStep(i)}
            className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
              i === step
                ? 'border-brand-500 bg-brand-500/15 text-brand-300'
                : 'border-slate-800 text-slate-500 hover:text-slate-300'
            }`}
          >
            {i + 1}. {s.title}
          </button>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <StepComponent profile={profile} set={set} />
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button
          onClick={() => setStep(Math.max(0, step - 1))}
          disabled={step === 0}
          className="rounded-lg border border-slate-700 px-5 py-2.5 font-medium text-slate-300 disabled:opacity-40"
        >
          ← Retour
        </button>
        <button
          onClick={next}
          disabled={!canContinue}
          className="rounded-lg bg-gradient-to-r from-brand-600 to-boost-500 px-6 py-2.5 font-semibold text-white shadow-lg shadow-brand-600/20 disabled:opacity-40"
        >
          {isLast ? '⚡ Générer mon kit de diffusion' : 'Continuer →'}
        </button>
      </div>
      {!canContinue && step === 0 && (
        <p className="mt-3 text-right text-xs text-slate-500">
          Nom, catégorie et description sont requis pour générer votre kit.
        </p>
      )}
    </div>
  )
}
