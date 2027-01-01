import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  define: {
    __FILM_MEDIA__: JSON.stringify(existsSync('public/clips') ? '' : 'https://film.fim.ai'),
  },
  server: { port: 5197 },
})
