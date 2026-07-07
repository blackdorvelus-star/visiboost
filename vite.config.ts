import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// `base` : GitHub Pages sert le site sous /visiboost/ ; Vercel et le dev local
// utilisent la racine (VITE_BASE n'y est pas défini).
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react(), tailwindcss()],
})
