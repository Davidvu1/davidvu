import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  base: '/',
  // Bundled into the prerender build, because Node can't import gsap's ES modules directly
  ssr: {
    noExternal: ['gsap'],
  },
})
