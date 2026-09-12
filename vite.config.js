import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Local-only dev server. No external API calls, no CDN dependencies.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  }, 
  preview: {
    host: '0.0.0.0',
    allowedHosts: true
  }
})
