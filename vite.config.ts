import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Caminhos relativos: o site funciona no GitHub Pages com qualquer nome de repositório
  base: './',
  plugins: [react()],
})
