import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { loadProfile } from './lib/storage'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
    isActive
      ? 'bg-brand-600/20 text-brand-300'
      : 'text-slate-400 hover:text-slate-200'
  }`

export default function App() {
  // useLocation force la relecture du profil à chaque navigation.
  useLocation()
  const hasProfile = loadProfile() !== null

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-white">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-boost-500 text-base">
              📡
            </span>
            Visi<span className="text-brand-400">Boost</span>
          </Link>
          <nav className="flex items-center gap-1">
            <NavLink to="/profil" className={navLinkClass}>
              Mon profil
            </NavLink>
            <NavLink to="/kit" className={navLinkClass}>
              Kit de diffusion
            </NavLink>
            <NavLink to="/diffusion" className={navLinkClass}>
              Diffusion
            </NavLink>
            {!hasProfile && (
              <Link
                to="/profil"
                className="ml-2 hidden rounded-lg bg-brand-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-brand-500 sm:block"
              >
                Commencer
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-slate-800/80 py-8 text-center text-sm text-slate-500">
        <p>
          VisiBoost — votre entreprise, visible partout. Vos données restent
          dans votre navigateur.
        </p>
      </footer>
    </div>
  )
}
