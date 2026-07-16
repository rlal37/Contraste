<script>
  // Apresentação pura: cartões-espécime lado a lado para comparar o original
  // com as sugestões. Cada cartão pinta a cor sobre o mesmo fundo.
  // items: [{ label, fg, bg, ratio, hex, current: bool, onApply?: fn }]
  let { items } = $props()

  const fmtRatio = (r) => r.toFixed(2).replace('.', ',')
</script>

<div class="strip" role="list">
  {#each items as item}
    <article class="card" class:current={item.current} role="listitem">
      <span class="tag">
        {item.label}
        {#if item.current}<span class="badge">atual</span>{/if}
      </span>

      <div class="chip" style="--fg: {item.fg}; --bg: {item.bg}">
        <span class="aa">Aa</span>
        <span class="sample">Texto de exemplo</span>
      </div>

      <div class="meta">
        <code class="hex">{item.hex}</code>
        <span class="ratio">{fmtRatio(item.ratio)}:1</span>
      </div>

      {#if item.onApply}
        <button class="apply" type="button" onclick={item.onApply}>
          Aplicar
        </button>
      {:else}
        <span class="apply-placeholder" aria-hidden="true"></span>
      {/if}
    </article>
  {/each}
</div>

<style>
  .strip {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(9.5rem, 12.5rem));
    gap: 0.75rem;
  }

  .card {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: var(--r-md);
    padding: 0.85rem;
  }
  .card.current {
    border-color: var(--line-strong);
    background: var(--panel-sunken);
  }

  .tag {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-family: var(--font-display);
    font-weight: 500;
    font-size: 0.85rem;
  }
  .badge {
    font-family: var(--font-mono);
    font-size: 0.6rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--ink-faint);
    border: 1px solid var(--line-strong);
    border-radius: 999px;
    padding: 0.05rem 0.4rem;
  }

  .chip {
    background: var(--bg);
    color: var(--fg);
    border: 1px solid rgba(20, 23, 31, 0.1);
    border-radius: var(--r-sm);
    padding: 0.85rem 0.9rem 0.9rem;
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
  }
  .aa {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 1.6rem;
    line-height: 1;
  }
  .sample {
    font-size: 0.8rem;
  }

  .meta {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.5rem;
  }
  .hex {
    font-family: var(--font-mono);
    font-size: 0.85rem;
    color: var(--ink);
  }
  .ratio {
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--ink-soft);
  }

  .apply {
    background: var(--accent);
    color: #fff;
    border: none;
    border-radius: var(--r-sm);
    padding: 0.45rem;
    font-family: var(--font-display);
    font-weight: 500;
    font-size: 0.85rem;
    cursor: pointer;
    transition: background 0.15s ease;
  }
  .apply:hover {
    background: var(--accent-ink);
  }
  .apply-placeholder {
    height: 1.9rem;
  }
</style>
