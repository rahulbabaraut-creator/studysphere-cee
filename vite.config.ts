import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    // Raise the warning threshold to 1 MB; this changes the warning only,
    // not the generated bundle size or runtime performance.
    chunkSizeWarningLimit: 1000,
  },
})
