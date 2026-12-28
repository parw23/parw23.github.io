import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Rutas relativas: funciona en usuario.github.io y también en usuario.github.io/repositorio
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      // Dos páginas: el portafolio y Jarvis (en /jarvis/).
      input: ['index.html', 'jarvis/index.html'],
    },
  },
})
