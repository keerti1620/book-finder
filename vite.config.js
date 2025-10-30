import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ✅ This ensures correct root and port for localhost
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  },
  build: {
    outDir: 'dist'
  }
})
