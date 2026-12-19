import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The 3D scene (three + r3f) stays in its own lazy chunk; stable vendor chunks cache well across deploys.
export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { output: { manualChunks: { react: ['react', 'react-dom'], motion: ['framer-motion'], gsap: ['gsap', 'lenis'] } } } }
})
