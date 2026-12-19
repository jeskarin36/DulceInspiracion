import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // ◄ 1. Importa esto
import path from 'path'

export default defineConfig({
  plugins: [
    tailwindcss(), // ◄ 2. Ponlo AQUÍ (DEBE ir antes de react())
    react(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'), // ◄ 2. Configura el alias aquí
    },
  },
})