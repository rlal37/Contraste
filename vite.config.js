import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

// base = nome do repositório no GitHub Pages (case-sensitive no caminho).
// Repo: github.com/rlal37/Contraste → Pages em /Contraste/.
export default defineConfig({
  plugins: [svelte()],
  base: '/Contraste/',
})
