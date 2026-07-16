<script>
  import { suggestAdjustments } from '../lib/contrast.js'
  import Comparison from './Comparison.svelte'

  // fg/bg como HEX; target = razão-alvo; onApply(hex) troca o primeiro plano.
  let { fg, fgRgb, bgRgb, bg, ratio, target, targetLabel, onApply } = $props()

  let candidates = $derived(suggestAdjustments(fgRgb, bgRgb, target))

  let items = $derived([
    { label: 'Original', fg, bg, ratio, hex: fg, current: true },
    ...candidates.map((c, i) => ({
      label: `Sugestão ${i + 1}`,
      fg: c.hex,
      bg,
      ratio: c.ratio,
      hex: c.hex,
      current: false,
      onApply: () => onApply(c.hex),
    })),
  ])
</script>

<section class="suggestions" aria-label="Sugestões de ajuste">
  <div class="lead">
    <span class="eyebrow">Ajuste mínimo</span>
    <h2 class="headline">Contraste insuficiente para {targetLabel}.</h2>
    <p class="sub">
      {#if candidates.length > 0}
        Estas alternativas mexem só na luminosidade do texto — mantêm o matiz e
        cruzam o alvo de <strong>{target.toString().replace('.', ',')}:1</strong>.
      {:else}
        Não há ajuste só de luminosidade que atinja o alvo mantendo esta cor.
        Tente também mudar o fundo.
      {/if}
    </p>
  </div>

  <Comparison {items} />
</section>

<style>
  .suggestions {
    background: var(--accent-wash);
    border: 1px solid #d5daf8;
    border-radius: var(--r-lg);
    padding: clamp(1.2rem, 3vw, 1.75rem);
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
  }

  .lead {
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
  }
  .headline {
    font-size: 1.3rem;
    font-weight: 600;
    color: var(--ink);
  }
  .sub {
    color: var(--ink-soft);
    font-size: 0.95rem;
    max-width: 60ch;
  }
  .sub strong {
    font-family: var(--font-mono);
    font-weight: 700;
    color: var(--ink);
  }
</style>
