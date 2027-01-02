import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  build: { rolldownOptions: { input: ['index.html', 'gallery/index.html'] } },
  plugins: [react(),tailwindcss()],
})
