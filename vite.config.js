import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // git worktrees under CloudDocs defeat Vite's allow-list path matching;
    // dev-only, localhost-only relaxation
    fs: { strict: false },
  },
  build: {
    sourcemap: false,
  },
})
