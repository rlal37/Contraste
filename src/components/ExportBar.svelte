<script>
  let { fg, bg } = $props()

  let css = $derived(`--cor-texto: ${fg};\n--cor-fundo: ${bg};`)

  let flash = $state('') // qual botão acabou de copiar
  let timer
  async function copy(kind, text) {
    try {
      await navigator.clipboard.writeText(text)
      flash = kind
      clearTimeout(timer)
      timer = setTimeout(() => (flash = ''), 1500)
    } catch {
      /* clipboard indisponível */
    }
  }
</script>

<section class="export" aria-label="Exportar">
  <div class="snippet">
    <span class="eyebrow">Variáveis CSS</span>
    <pre><code>{css}</code></pre>
  </div>

  <div class="buttons">
    <button type="button" onclick={() => copy('css', css)}>
      {flash === 'css' ? 'CSS copiado ✓' : 'Copiar CSS'}
    </button>
    <button type="button" onclick={() => copy('link', location.href)}>
      {flash === 'link' ? 'Link copiado ✓' : 'Copiar link'}
    </button>
  </div>
</section>

<style>
  .export {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 1rem;
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: var(--r-lg);
    padding: 1.1rem 1.3rem;
    box-shadow: var(--shadow-sm);
  }

  .snippet {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    min-width: 0;
  }
  pre {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 0.9rem;
    line-height: 1.5;
    color: var(--ink);
    white-space: pre-wrap;
    word-break: break-word;
  }

  .buttons {
    display: flex;
    gap: 0.6rem;
    flex-wrap: wrap;
  }
  button {
    background: var(--ink);
    color: var(--paper);
    border: none;
    border-radius: var(--r-md);
    padding: 0.6rem 1.1rem;
    font-family: var(--font-display);
    font-weight: 500;
    font-size: 0.9rem;
    cursor: pointer;
    transition: opacity 0.15s ease;
    white-space: nowrap;
  }
  button:hover {
    opacity: 0.85;
  }
</style>
