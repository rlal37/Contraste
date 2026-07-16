<script>
  // Medidor: a razão como leitura de instrumento sobre uma régua log 1→21,
  // com os limiares WCAG marcados e um marcador que desliza ao vivo.
  let { ratio } = $props()

  // Escala logarítmica: concentra 1–7 (onde vivem todos os limiares) na
  // maior parte da régua. Posição em 0–100%.
  const MIN = 1
  const MAX = 21
  const logPos = (r) => {
    const clamped = Math.min(MAX, Math.max(MIN, r))
    return (Math.log(clamped) / Math.log(MAX)) * 100
  }

  const ticks = [
    { at: 3, label: '3' },
    { at: 4.5, label: '4,5' },
    { at: 7, label: '7' },
  ]

  let pos = $derived(logPos(ratio))
  let shown = $derived(ratio.toFixed(2).replace('.', ','))

  // Verdício curto: o teto que a razão alcança.
  let verdict = $derived.by(() => {
    if (ratio >= 7) return { text: 'Excelente — passa em tudo', tone: 'pass' }
    if (ratio >= 4.5) return { text: 'Bom para texto comum (AA)', tone: 'pass' }
    if (ratio >= 3) return { text: 'Só texto grande e componentes', tone: 'mid' }
    return { text: 'Insuficiente para texto', tone: 'fail' }
  })
</script>

<section class="readout" aria-label="Razão de contraste">
  <div class="head">
    <span class="eyebrow">Razão de contraste</span>
    <p class="verdict {verdict.tone}">{verdict.text}</p>
  </div>

  <div class="value">
    <span class="num" aria-hidden="true">{shown}</span>
    <span class="ratio-of" aria-hidden="true">:1</span>
    <span class="sr-only">{shown} para 1</span>
  </div>

  <div class="meter" role="img" aria-label={`${shown} para 1, numa escala de 1 a 21`}>
    <div class="track">
      {#each ticks as t}
        <span class="tick" style="left: {logPos(t.at)}%">
          <span class="tick-line"></span>
          <span class="tick-label">{t.label}</span>
        </span>
      {/each}
      <span class="fill" style="width: {pos}%"></span>
      <span class="marker" style="left: {pos}%"></span>
    </div>
    <div class="scale-ends">
      <span>1</span>
      <span>21</span>
    </div>
  </div>
</section>

<style>
  .readout {
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: var(--r-lg);
    padding: 1.4rem 1.5rem 1.6rem;
    box-shadow: var(--shadow-sm);
  }

  .head {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }
  .verdict {
    font-family: var(--font-display);
    font-weight: 500;
    font-size: 1rem;
  }
  .verdict.pass {
    color: var(--pass);
  }
  .verdict.fail {
    color: var(--fail);
  }
  .verdict.mid {
    color: var(--ink-soft);
  }

  .value {
    display: flex;
    align-items: baseline;
    gap: 0.25rem;
    margin: 0.4rem 0 1.3rem;
  }
  .num {
    font-family: var(--font-mono);
    font-weight: 700;
    font-size: clamp(3.4rem, 11vw, 5.5rem);
    line-height: 0.9;
    letter-spacing: -0.02em;
    color: var(--ink);
    font-variant-numeric: tabular-nums;
  }
  .ratio-of {
    font-family: var(--font-mono);
    font-size: clamp(1.4rem, 4vw, 2rem);
    color: var(--ink-faint);
  }

  .meter {
    margin-top: 0.5rem;
  }
  .track {
    position: relative;
    height: 10px;
    background: var(--panel-sunken);
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px var(--line);
  }
  .fill {
    position: absolute;
    left: 0;
    top: 0;
    height: 100%;
    background: var(--accent);
    border-radius: 999px;
    transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .marker {
    position: absolute;
    top: 50%;
    width: 16px;
    height: 16px;
    background: var(--panel);
    border: 3px solid var(--accent);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    box-shadow: var(--shadow-sm);
    transition: left 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .tick {
    position: absolute;
    top: 0;
    transform: translateX(-50%);
    z-index: 1;
  }
  .tick-line {
    display: block;
    width: 2px;
    height: 10px;
    background: var(--line-strong);
    margin: 0 auto;
  }
  .tick-label {
    position: absolute;
    top: 14px;
    left: 50%;
    transform: translateX(-50%);
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--ink-faint);
    white-space: nowrap;
  }

  .scale-ends {
    display: flex;
    justify-content: space-between;
    margin-top: 1.9rem;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--ink-faint);
  }
</style>
