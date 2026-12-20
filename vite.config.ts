import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  preview: {
    // Permite compartir `npm run preview` por un túnel rápido de Cloudflare (*.trycloudflare.com).
    allowedHosts: ['.trycloudflare.com'],
  },
})
