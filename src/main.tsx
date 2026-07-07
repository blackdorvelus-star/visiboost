import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import Home from './pages/Home.tsx'
import Profil from './pages/Profil.tsx'
import Kit from './pages/Kit.tsx'
import Diffusion from './pages/Diffusion.tsx'

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <App />,
      children: [
        { index: true, element: <Home /> },
        { path: 'profil', element: <Profil /> },
        { path: 'kit', element: <Kit /> },
        { path: 'diffusion', element: <Diffusion /> },
      ],
    },
  ],
  // Suit le `base` de Vite (racine en local/Vercel, /visiboost/ sur GitHub Pages).
  { basename: import.meta.env.BASE_URL },
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
