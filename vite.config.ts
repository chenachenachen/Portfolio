import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    // Keep the Latin font in the CSS so the local copy also works offline.
    assetsInlineLimit: 65536,
    modulePreload: false,
  },
})
