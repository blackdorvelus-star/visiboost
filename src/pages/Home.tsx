import { Link } from 'react-router-dom'
import { PLATFORMS } from '../data/platforms'
import { loadProfile } from '../lib/storage'

const STEPS = [
  {
    emoji: '✍️',
    title: '1. Entrez vos infos une seule fois',
    text: "Nom, site web, description, coordonnées — 3 minutes, c'est tout ce qu'on vous demandera jamais.",
  },
  {
    emoji: '⚡',
    title: '2. Votre kit de diffusion est généré',
    text: 'Descriptions optimisées, bios réseaux sociaux, posts prêts à publier, données structurées SEO — tout est écrit pour vous.',
  },
  {
    emoji: '📡',
    title: `3. Diffusez sur ${PLATFORMS.length}+ plateformes`,
    text: 'Google, Bing, Apple, annuaires, réseaux sociaux : chaque plateforme avec son lien direct et votre texte prêt à coller.',
  },
  {
    emoji: '📈',
    title: '4. Regardez votre score grimper',
    text: 'Suivez votre progression plateforme par plateforme et voyez votre visibilité web exploser.',
  },
]

export default function Home() {
  const hasProfile = loadProfile() !== null

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(51,132,253,0.18),transparent_60%)]" />
        <div className="mx-auto max-w-4xl px-4 pb-20 pt-24 text-center">
          <p className="mb-4 inline-block rounded-full border border-brand-500/40 bg-brand-500/10 px-4 py-1 text-sm text-brand-300">
            {PLATFORMS.length}+ plateformes · 100% gratuit · aucune inscription
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Votre entreprise,{' '}
            <span className="bg-gradient-to-r from-brand-400 to-boost-400 bg-clip-text text-transparent">
              visible partout
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
            Entrez vos informations <strong className="text-slate-200">une seule fois</strong>.
            VisiBoost génère tous vos textes de présentation et vous guide pour
            diffuser votre entreprise sur Google, Bing, Apple, les annuaires et
            les réseaux sociaux — en un après-midi au lieu de trois semaines.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to={hasProfile ? '/diffusion' : '/profil'}
              className="rounded-xl bg-gradient-to-r from-brand-600 to-boost-500 px-8 py-3.5 text-lg font-bold text-white shadow-lg shadow-brand-600/30 transition-transform hover:scale-105"
            >
              {hasProfile ? 'Reprendre ma diffusion →' : 'Booster ma visibilité →'}
            </Link>
            <Link
              to="/diffusion"
              className="rounded-xl border border-slate-700 px-8 py-3.5 text-lg font-semibold text-slate-300 hover:border-slate-500"
            >
              Voir les plateformes
            </Link>
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold text-white">
          Comment ça marche
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
            >
              <div className="mb-3 text-3xl">{s.emoji}</div>
              <h3 className="mb-2 font-semibold text-white">{s.title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pourquoi */}
      <section className="border-y border-slate-800/80 bg-slate-900/30">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <h2 className="text-3xl font-bold text-white">
            Pourquoi la plupart des entreprises restent invisibles
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Être visible sur le web, ce n'est pas un secret — c'est une corvée.
            Créer 40 fiches d'entreprise, réécrire 40 fois la même description,
            retrouver 40 formulaires d'inscription… presque personne ne le fait.
            <strong className="text-slate-200">
              {' '}
              C'est exactement pour ça que ceux qui le font gagnent.
            </strong>{' '}
            VisiBoost élimine la corvée : les textes sont écrits, les liens sont
            prêts, il ne reste que les clics.
          </p>
          <div className="mt-10 grid gap-4 text-left sm:grid-cols-3">
            {[
              ['🎯', 'Cohérence parfaite', 'Le même nom, la même adresse, la même description partout — le signal #1 du SEO local.'],
              ['🔗', 'Des dizaines de backlinks', 'Chaque fiche créée est un lien de plus qui pointe vers votre site et renforce son autorité.'],
              ['🥇', 'Dominez votre nom', "Quand on cherche votre entreprise sur Google, c'est VOUS qui occupez toute la première page."],
            ].map(([emoji, title, text]) => (
              <div key={title} className="rounded-xl border border-slate-800 bg-slate-950/60 p-5">
                <div className="mb-2 text-2xl">{emoji}</div>
                <h3 className="mb-1 font-semibold text-white">{title}</h3>
                <p className="text-sm text-slate-400">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h2 className="text-3xl font-bold text-white">
          3 minutes de saisie. Une visibilité qui travaille pour vous 24/7.
        </h2>
        <Link
          to="/profil"
          className="mt-8 inline-block rounded-xl bg-gradient-to-r from-brand-600 to-boost-500 px-10 py-4 text-lg font-bold text-white shadow-lg shadow-brand-600/30 transition-transform hover:scale-105"
        >
          Créer mon profil gratuitement →
        </Link>
        <p className="mt-4 text-sm text-slate-500">
          Aucun compte requis. Vos données restent dans votre navigateur.
        </p>
      </section>
    </div>
  )
}
