<script>
  import { parseHex, formatHex } from './lib/color.js'
  import { contrastRatio, diagnose } from './lib/contrast.js'
  import ColorInput from './components/ColorInput.svelte'
  import RatioReadout from './components/RatioReadout.svelte'
  import DiagnosticTable from './components/DiagnosticTable.svelte'
  import Preview from './components/Preview.svelte'
  import Suggestions from './components/Suggestions.svelte'
  import ExportBar from './components/ExportBar.svelte'

  // Estado inicial: URL (combinação compartilhável) ou padrão.
  const params = new URLSearchParams(location.search)
  const urlFg = parseHex(params.get('fg'))
  const urlBg = parseHex(params.get('bg'))

  // Únicas fontes de verdade: as duas cores.
  let fg = $state(urlFg ? formatHex(urlFg) : '#8c8c96')
  let bg = $state(urlBg ? formatHex(urlBg) : '#f7f8fa')

  // Mantém a URL em sincronia (sem poluir o histórico).
  $effect(() => {
    const p = new URLSearchParams({ fg: fg.slice(1), bg: bg.slice(1) })
    history.replaceState(null, '', `${location.pathname}?${p}`)
  })

  // Tudo o mais decorre delas.
  let fgRgb = $derived(parseHex(fg))
  let bgRgb = $derived(parseHex(bg))
  let ratio = $derived(contrastRatio(fgRgb, bgRgb))
  let diag = $derived(diagnose(ratio))

  // Alvo primário: AA para texto comum (o uso mais frequente).
  const TARGET = 4.5
  const TARGET_LABEL = 'texto comum (AA)'
  let needsHelp = $derived(!diag.normalText.aa)

  function invert() {
    ;[fg, bg] = [bg, fg]
  }
</script>

<div class="page">
  <header class="masthead">
    <div class="brand">
      <span class="mark" aria-hidden="true"></span>
      <span class="wordmark">Contraste</span>
    </div>
    <p class="tagline">
      Escolha duas cores, veja onde elas funcionam e encontre uma alternativa acessível.
    </p>
  </header>

  <main class="grid">
    <section class="controls" aria-label="Cores">
      <ColorInput role="Primeiro plano" label="Texto" bind:value={fg} />

      <div class="seam">
        <button class="swap" onclick={invert} title="Inverter as cores">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
              d="M7 4v13M7 4L4 7m3-3l3 3M17 20V7m0 13l3-3m-3 3l-3-3"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span class="sr-only">Inverter primeiro plano e fundo</span>
        </button>
      </div>

      <ColorInput role="Fundo" label="Fundo" bind:value={bg} />
    </section>

    <div class="stack">
      <RatioReadout {ratio} />
      <DiagnosticTable {diag} />
    </div>

    <div class="full">
      <Preview {fg} {bg} />
    </div>

    {#if needsHelp}
      <div class="full">
        <Suggestions
          {fg}
          {bg}
          {fgRgb}
          {bgRgb}
          {ratio}
          target={TARGET}
          targetLabel={TARGET_LABEL}
          onApply={(hex) => (fg = hex)}
        />
      </div>
    {/if}

    <div class="full">
      <ExportBar {fg} {bg} />
    </div>
  </main>

  <footer class="site-foot">
    <p>
      Processamento 100% local — as suas cores nunca saem do navegador. Sem
      cadastro, sem rastreio.
    </p>
    <a
      class="src"
      href="https://github.com/raullunaal/contraste"
      target="_blank"
      rel="noopener noreferrer"
    >
      Código-fonte ↗
    </a>
  </footer>
</div>

<style>
  .page {
    max-width: var(--maxw);
    margin: 0 auto;
    padding: clamp(1.25rem, 4vw, 3rem) clamp(1rem, 4vw, 2.5rem) 4rem;
  }

  /* Cabeçalho */
  .masthead {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    margin-bottom: clamp(1.5rem, 4vw, 2.75rem);
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 0.6rem;
  }
  .mark {
    width: 1.4rem;
    height: 1.4rem;
    border-radius: 50%;
    /* O próprio símbolo é um contraste: metade tinta, metade papel. */
    background: linear-gradient(90deg, var(--ink) 0 50%, transparent 50% 100%);
    box-shadow: inset 0 0 0 2px var(--ink);
  }
  .wordmark {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 1.5rem;
    letter-spacing: -0.02em;
  }
  .tagline {
    color: var(--ink-soft);
    font-size: 1.05rem;
    max-width: 44ch;
  }

  /* Grade principal */
  .grid {
    display: grid;
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
    gap: clamp(1rem, 2.5vw, 1.75rem);
    align-items: start;
  }
  .controls {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .stack {
    display: flex;
    flex-direction: column;
    gap: clamp(1rem, 2.5vw, 1.75rem);
    min-width: 0;
  }
  .full {
    grid-column: 1 / -1;
    min-width: 0;
  }

  /* Costura entre os dois campos, onde mora o botão inverter */
  .seam {
    position: relative;
    height: 0.9rem;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .seam::before {
    content: '';
    position: absolute;
    left: 1.5rem;
    right: 1.5rem;
    height: 1px;
    background: var(--line);
  }
  .swap {
    position: relative;
    display: grid;
    place-items: center;
    width: 2.4rem;
    height: 2.4rem;
    border-radius: 50%;
    background: var(--panel);
    color: var(--ink);
    border: 1px solid var(--line-strong);
    box-shadow: var(--shadow-sm);
    cursor: pointer;
    transition:
      transform 0.2s ease,
      color 0.2s ease,
      border-color 0.2s ease;
  }
  .swap:hover {
    color: var(--accent);
    border-color: var(--accent);
    transform: rotate(180deg);
  }

  /* Rodapé */
  .site-foot {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    margin-top: clamp(2rem, 5vw, 3.5rem);
    padding-top: 1.4rem;
    border-top: 1px solid var(--line);
  }
  .site-foot p {
    color: var(--ink-soft);
    font-size: 0.9rem;
    max-width: 60ch;
  }
  .src {
    font-family: var(--font-mono);
    font-size: 0.85rem;
    color: var(--accent-ink);
    text-decoration: none;
    white-space: nowrap;
  }
  .src:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  @media (max-width: 760px) {
    .grid {
      grid-template-columns: 1fr;
    }
  }
</style>
