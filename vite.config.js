import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

// base = nome do repositório no GitHub Pages.
// Confirmar o nome real do repo antes do deploy final.
export default defineConfig({
  plugins: [svelte()],
  base: '/contraste/',
})
