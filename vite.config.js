import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { copyFileSync, mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { getAllDetailPaths } from './src/utils/sections.js'

const OUT_DIR = 'dist'

// GitHub Pages has no SPA fallback: copy index.html into each detail route
// so deep links return 200, and to 404.html for any other path.
const spaRoutes = () => ({
  name: 'spa-routes',
  apply: 'build',
  closeBundle() {
    const outDir = resolve(OUT_DIR)
    const index = join(outDir, 'index.html')
    for (const route of getAllDetailPaths()) {
      const dir = join(outDir, route)
      mkdirSync(dir, { recursive: true })
      copyFileSync(index, join(dir, 'index.html'))
    }
    copyFileSync(index, join(outDir, '404.html'))
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    spaRoutes(),
  ],
  base: '/',
  build: {
    outDir: OUT_DIR,
    sourcemap: true,
  },
  server: {
    port: 3000,
    open: true,
  },
})
