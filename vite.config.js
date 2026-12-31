import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const page = (p) => fileURLToPath(new URL(p, import.meta.url))

// https://vitejs.dev/config/
// Multi-page: the home page plus one static page per case study under /work/<slug>/.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      input: {
        main: page('./index.html'),
        fleetredi: page('./work/fleetredi/index.html'),
        sprout: page('./work/sprout/index.html'),
        radar: page('./work/radar/index.html'),
        ramets: page('./work/ramets/index.html'),
      },
    },
  },
})
