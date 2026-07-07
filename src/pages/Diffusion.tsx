import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CATEGORY_LABELS, PLATFORMS } from '../data/platforms'
import type { Platform, PlatformStatus } from '../lib/types'
import { loadProfile, loadStatuses, saveStatuses } from '../lib/storage'

const STATUS_META: Record<
  PlatformStatus,
  { label: string; className: string }
> = {
  todo: { label: 'À faire', className: 'border-slate-700 text-slate-400' },
  submitted: {
    label: 'Soumis ⏳',
    className: 'border-amber-500/50 bg-amber-500/10 text-amber-300',
  },
  live: {
    label: 'En ligne ✓',
    className: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300',
  },
  skipped: {
    label: 'Ignoré',
    className: 'border-slate-800 text-slate-600',
  },
}

const NEXT_STATUS: Record<PlatformStatus, PlatformStatus> = {
  todo: 'submitted',
  submitted: 'live',
  live: 'skipped',
  skipped: 'todo',
}

const IMPACT_LABEL: Record<number, string> = {
  3: '🔥 Incontournable',
  2: '💪 Fort impact',
  1: '👍 Bon à avoir',
}

function PlatformCard({
  platform,
  status,
  onCycle,
  recommended,
}: {
  platform: Platform
  status: PlatformStatus
  onCycle: () => void
  recommended: boolean
}) {
  const meta = STATUS_META[status]
  return (
    <div
      className={`flex flex-col gap-3 rounded-xl border p-4 transition-colors ${
        status === 'live'
          ? 'border-emerald-500/30 bg-emerald-500/5'
          : status === 'skipped'
            ? 'border-slate-800/60 bg-slate-900/20 opacity-60'
            : 'border-slate-800 bg-slate-900/50'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-white">
            {platform.name}
            {recommended && (
              <span className="ml-2 rounded-full bg-boost-500/15 px-2 py-0.5 text-xs font-medium text-boost-400">
                Recommandé pour vous
              </span>
            )}
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            {IMPACT_LABEL[platform.impact]} ·{' '}
            {platform.free ? 'Gratuit' : 'Payant / freemium'}
          </p>
        </div>
        <button
          onClick={onCycle}
          title="Cliquez pour changer le statut"
          className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${meta.className}`}
        >
          {meta.label}
        </button>
      </div>
      <p className="text-sm leading-relaxed text-slate-400">
        {platform.description}
      </p>
      <a
        href={platform.submitUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex w-fit items-center gap-1 rounded-lg bg-brand-600/90 px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-brand-500"
      >
        Créer ma fiche ↗
      </a>
    </div>
  )
}

export default function Diffusion() {
  const profile = loadProfile()
  const [statuses, setStatuses] = useState<Record<string, PlatformStatus>>(
    loadStatuses,
  )
  const [filter, setFilter] = useState<string>('all')

  const cycle = (id: string) => {
    const current = statuses[id] ?? 'todo'
    const next = { ...statuses, [id]: NEXT_STATUS[current] }
    setStatuses(next)
    saveStatuses(next)
  }

  const { score, liveCount, activeTotal } = useMemo(() => {
    const active = PLATFORMS.filter((p) => (statuses[p.id] ?? 'todo') !== 'skipped')
    const totalWeight = active.reduce((sum, p) => sum + p.impact, 0)
    const earned = active.reduce((sum, p) => {
      const s = statuses[p.id] ?? 'todo'
      if (s === 'live') return sum + p.impact
      if (s === 'submitted') return sum + p.impact * 0.5
      return sum
    }, 0)
    return {
      score: totalWeight ? Math.round((earned / totalWeight) * 100) : 0,
      liveCount: PLATFORMS.filter((p) => statuses[p.id] === 'live').length,
      activeTotal: active.length,
    }
  }, [statuses])

  const categories = Object.keys(CATEGORY_LABELS)
  const visible = PLATFORMS.filter(
    (p) => filter === 'all' || p.category === filter,
  )
  // Les incontournables d'abord, puis par impact décroissant.
  const sorted = [...visible].sort((a, b) => b.impact - a.impact)

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Centre de diffusion</h1>
          <p className="mt-2 max-w-xl text-slate-400">
            {PLATFORMS.length} plateformes, chacune avec son lien direct.
            Ouvrez, collez votre kit, cochez.{' '}
            {!profile && (
              <>
                <Link to="/profil" className="text-brand-400 underline">
                  Créez votre profil
                </Link>{' '}
                pour générer vos textes d'abord.
              </>
            )}
          </p>
        </div>

        {/* Score de visibilité */}
        <div className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 px-6 py-4">
          <div>
            <div className="text-4xl font-extrabold text-transparent bg-gradient-to-r from-brand-400 to-boost-400 bg-clip-text">
              {score}
            </div>
            <div className="text-xs text-slate-500">score /100</div>
          </div>
          <div className="h-10 w-px bg-slate-800" />
          <div>
            <div className="text-2xl font-bold text-white">
              {liveCount}
              <span className="text-base font-normal text-slate-500">
                /{activeTotal}
              </span>
            </div>
            <div className="text-xs text-slate-500">fiches en ligne</div>
          </div>
        </div>
      </div>

      {/* Barre de progression */}
      <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand-500 to-boost-400 transition-all duration-700"
          style={{ width: `${score}%` }}
        />
      </div>

      {/* Filtres */}
      <div className="mt-8 flex flex-wrap gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
            filter === 'all'
              ? 'border-brand-500 bg-brand-500/15 text-brand-300'
              : 'border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          Toutes ({PLATFORMS.length})
        </button>
        {categories.map((c) => {
          const { label, emoji } = CATEGORY_LABELS[c]
          const count = PLATFORMS.filter((p) => p.category === c).length
          return (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
                filter === c
                  ? 'border-brand-500 bg-brand-500/15 text-brand-300'
                  : 'border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {emoji} {label} ({count})
            </button>
          )
        })}
      </div>

      {/* Astuce statut */}
      <p className="mt-4 text-xs text-slate-500">
        💡 Cliquez sur le badge de statut pour le faire évoluer : À faire →
        Soumis → En ligne → Ignoré. Votre progression est sauvegardée
        automatiquement.
      </p>

      {/* Grille */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((p) => (
          <PlatformCard
            key={p.id}
            platform={p}
            status={statuses[p.id] ?? 'todo'}
            onCycle={() => cycle(p.id)}
            recommended={
              !!profile?.category && !!p.bestFor?.includes(profile.category)
            }
          />
        ))}
      </div>
    </div>
  )
}
