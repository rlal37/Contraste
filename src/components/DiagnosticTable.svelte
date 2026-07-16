<script>
  import { THRESHOLDS } from '../lib/contrast.js'

  // Recebe o objeto de diagnose(ratio).
  let { diag } = $props()

  const fmt = (n) => n.toString().replace('.', ',') + ':1'

  let rows = $derived([
    {
      context: 'Texto comum',
      hint: 'abaixo de 24px',
      aa: { pass: diag.normalText.aa, need: THRESHOLDS.normalText.aa },
      aaa: { pass: diag.normalText.aaa, need: THRESHOLDS.normalText.aaa },
    },
    {
      context: 'Texto grande',
      hint: '≥ 24px ou 18,66px bold',
      aa: { pass: diag.largeText.aa, need: THRESHOLDS.largeText.aa },
      aaa: { pass: diag.largeText.aaa, need: THRESHOLDS.largeText.aaa },
    },
    {
      context: 'Componentes e gráficos',
      hint: 'ícones, bordas, dados',
      aa: { pass: diag.graphics.aa, need: THRESHOLDS.graphics.aa },
      aaa: null,
    },
  ])
</script>

<section class="diag" aria-label="Diagnóstico por contexto">
  <div class="head-row">
    <span class="eyebrow">Onde funciona</span>
    <div class="cols">
      <span>AA</span>
      <span>AAA</span>
    </div>
  </div>

  <ul class="rows">
    {#each rows as row}
      <li class="row">
        <div class="ctx">
          <span class="ctx-name">{row.context}</span>
          <span class="ctx-hint">{row.hint}</span>
        </div>
        <div class="cells">
          {#each [row.aa, row.aaa] as cell}
            {#if cell == null}
              <span class="cell na" aria-label="Não se aplica">
                <span class="dash">—</span>
              </span>
            {:else}
              <span class="cell {cell.pass ? 'pass' : 'fail'}">
                {#if cell.pass}
                  <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
                    <path
                      d="M3.5 8.5l3 3 6-7"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                {:else}
                  <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
                    <path
                      d="M4 4l8 8M12 4l-8 8"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                    />
                  </svg>
                {/if}
                <span class="label">{cell.pass ? 'Passa' : 'Falha'}</span>
                <span class="need">{fmt(cell.need)}</span>
              </span>
            {/if}
          {/each}
        </div>
      </li>
    {/each}
  </ul>
</section>

<style>
  .diag {
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: var(--r-lg);
    padding: 1.2rem 1.4rem 0.6rem;
    box-shadow: var(--shadow-sm);
  }

  .head-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 0.6rem;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(2, 5.4rem);
    gap: 0.5rem;
    text-align: center;
  }
  .cols span {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    letter-spacing: 0.1em;
    color: var(--ink-faint);
  }

  .rows {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.7rem 0;
    border-top: 1px solid var(--line);
  }

  .ctx {
    display: flex;
    flex-direction: column;
    gap: 0.05rem;
  }
  .ctx-name {
    font-family: var(--font-display);
    font-weight: 500;
    font-size: 0.98rem;
  }
  .ctx-hint {
    font-size: 0.78rem;
    color: var(--ink-faint);
  }

  .cells {
    display: grid;
    grid-template-columns: repeat(2, 5.4rem);
    gap: 0.5rem;
  }
  .cell {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.05rem;
    padding: 0.35rem 0.25rem;
    border-radius: var(--r-sm);
  }
  .cell.pass {
    color: var(--pass);
    background: var(--pass-wash);
  }
  .cell.fail {
    color: var(--fail);
    background: var(--fail-wash);
  }
  .cell.na {
    color: var(--ink-faint);
    align-items: center;
    justify-content: center;
  }
  .label {
    font-size: 0.8rem;
    font-weight: 600;
    font-family: var(--font-body);
  }
  .need {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    opacity: 0.75;
  }
  .dash {
    font-family: var(--font-mono);
    padding: 0.35rem 0;
  }
</style>
