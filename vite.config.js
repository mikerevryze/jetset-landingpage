import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // listen on 0.0.0.0 so Replit can proxy the preview
    port: 5000, // Replit's webview forwards port 5000 by default
    allowedHosts: true, // allow Replit's *.replit.dev preview hostnames
  },
  preview: {
    host: true,
    port: 5000,
    allowedHosts: true,
  },
})
