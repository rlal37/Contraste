import { mount } from 'svelte'
import App from './App.svelte'

// Fontes auto-hospedadas (empacotadas no build) — nada é buscado em servidor
// externo, coerente com o processamento 100% local da ferramenta.
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/inter'
import '@fontsource/space-mono/400.css'
import '@fontsource/space-mono/700.css'

import './app.css'

const app = mount(App, {
  target: document.getElementById('app'),
})

export default app
