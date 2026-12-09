import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  // Il prerendering (scripts/prerender.js) include tutte le dipendenze nel bundle SSR.
  ssr: { noExternal: true },
})
