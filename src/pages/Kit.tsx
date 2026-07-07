import { Link } from 'react-router-dom'
import { CopyBlock } from '../components/CopyBlock'
import { generateKit } from '../lib/generator'
import { loadProfile } from '../lib/storage'

export default function Kit() {
  const profile = loadProfile()

  if (!profile || !profile.name) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <div className="mb-4 text-5xl">📝</div>
        <h1 className="text-2xl font-bold text-white">
          Créez d'abord votre profil
        </h1>
        <p className="mt-2 text-slate-400">
          Le kit de diffusion est généré à partir des informations de votre
          entreprise — 3 minutes de saisie et tout apparaît ici.
        </p>
        <Link
          to="/profil"
          className="mt-6 inline-block rounded-xl bg-brand-600 px-8 py-3 font-semibold text-white hover:bg-brand-500"
        >
          Créer mon profil →
        </Link>
      </div>
    )
  }

  const kit = generateKit(profile)

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">
            Kit de diffusion — {profile.name}
          </h1>
          <p className="mt-2 text-slate-400">
            Tous vos textes, prêts à copier. Utilisez-les tels quels sur chaque
            plateforme — la cohérence est votre meilleure arme SEO.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/profil"
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:border-slate-500"
          >
            Modifier le profil
          </Link>
          <Link
            to="/diffusion"
            className="rounded-lg bg-gradient-to-r from-brand-600 to-boost-500 px-4 py-2 text-sm font-semibold text-white"
          >
            Passer à la diffusion →
          </Link>
        </div>
      </div>

      <div className="mt-10 space-y-10">
        {kit.map((section) => (
          <section key={section.id}>
            <h2 className="mb-4 text-xl font-bold text-white">
              {section.emoji} {section.title}
            </h2>
            <div className="space-y-4">
              {section.items.map((item) => (
                <CopyBlock key={item.id} item={item} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-14 rounded-2xl border border-brand-500/30 bg-brand-500/10 p-6 text-center">
        <h2 className="text-xl font-bold text-white">
          Votre kit est prêt. Maintenant, diffusez. 📡
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-slate-300">
          Chaque plateforme de la page Diffusion a un lien direct vers son
          formulaire d'inscription — collez vos textes et cochez au fur et à
          mesure.
        </p>
        <Link
          to="/diffusion"
          className="mt-5 inline-block rounded-xl bg-gradient-to-r from-brand-600 to-boost-500 px-8 py-3 font-bold text-white shadow-lg shadow-brand-600/30"
        >
          Lancer ma diffusion →
        </Link>
      </div>
    </div>
  )
}
