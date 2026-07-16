<script>
  import { parseHex, formatHex } from '../lib/color.js'

  // value é sempre um HEX canônico (#rrggbb). Bindável ao pai.
  let { label, role, value = $bindable() } = $props()

  const uid = 'ci-' + Math.random().toString(36).slice(2, 8)

  // Texto que o usuário digita — permite estados intermediários inválidos
  // sem quebrar o valor canônico.
  let text = $state(value)
  let editing = $state(false)

  // Quando o valor canônico muda por fora (picker, inverter, URL) e não
  // estamos digitando, reflete no campo de texto.
  $effect(() => {
    if (!editing) text = value
  })

  function commitText() {
    const parsed = parseHex(text)
    if (parsed) value = formatHex(parsed)
    text = value // normaliza (ou reverte se inválido)
    editing = false
  }

  function onColorPick(e) {
    value = e.currentTarget.value
  }

  let copied = $state(false)
  let copyTimer
  async function copyHex() {
    try {
      await navigator.clipboard.writeText(value)
      copied = true
      clearTimeout(copyTimer)
      copyTimer = setTimeout(() => (copied = false), 1400)
    } catch {
      /* clipboard indisponível — ignora silenciosamente */
    }
  }
</script>

<div class="field" style="--swatch: {value}">
  <label class="label" for={uid}>
    <span class="eyebrow">{role}</span>
    <span class="name">{label}</span>
  </label>

  <div class="row">
    <span class="swatch-wrap">
      <input
        class="swatch"
        type="color"
        {value}
        oninput={onColorPick}
        aria-label={`Seletor visual — ${label}`}
      />
    </span>

    <input
      id={uid}
      class="hex"
      type="text"
      size="7"
      inputmode="text"
      autocomplete="off"
      spellcheck="false"
      bind:value={text}
      onfocus={() => (editing = true)}
      onblur={commitText}
      onkeydown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
      aria-label={`Código HEX — ${label}`}
    />

    <button
      class="copy"
      class:done={copied}
      type="button"
      onclick={copyHex}
      aria-label={copied ? 'HEX copiado' : `Copiar HEX de ${label}`}
    >
      {#if copied}
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <path
            d="M3.5 8.5l3 3 6-7"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      {:else}
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6" />
          <path d="M10.5 5.5V4A1.5 1.5 0 009 2.5H4A1.5 1.5 0 002.5 4v5A1.5 1.5 0 004 10.5h1.5" fill="none" stroke="currentColor" stroke-width="1.6" />
        </svg>
      {/if}
    </button>
  </div>
</div>

<style>
  .field {
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: var(--r-lg);
    padding: 1rem 1.1rem 1.1rem;
    box-shadow: var(--shadow-sm);
  }

  .label {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    margin-bottom: 0.75rem;
    cursor: pointer;
  }
  .name {
    font-family: var(--font-display);
    font-size: 1.05rem;
    font-weight: 600;
  }

  .row {
    display: flex;
    align-items: stretch;
    gap: 0.6rem;
  }

  /* Swatch grande — o pedaço de cor é o protagonista do campo */
  .swatch-wrap {
    position: relative;
    flex: 0 0 auto;
    width: 3.25rem;
    height: 3.25rem;
    border-radius: var(--r-md);
    overflow: hidden;
    box-shadow: inset 0 0 0 1px rgba(20, 23, 31, 0.12);
  }
  .swatch {
    position: absolute;
    inset: -6px;
    width: calc(100% + 12px);
    height: calc(100% + 12px);
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
  }
  .swatch::-webkit-color-swatch-wrapper {
    padding: 0;
  }
  .swatch::-webkit-color-swatch {
    border: none;
  }
  .swatch::-moz-color-swatch {
    border: none;
  }

  .hex {
    flex: 1 1 auto;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 1.15rem;
    letter-spacing: 0.02em;
    text-transform: lowercase;
    color: var(--ink);
    background: var(--panel-sunken);
    border: 1px solid var(--line);
    border-radius: var(--r-md);
    padding: 0 0.85rem;
  }
  .hex:focus {
    background: var(--panel);
  }

  .copy {
    flex: 0 0 auto;
    display: grid;
    place-items: center;
    width: 2.6rem;
    border: 1px solid var(--line);
    background: var(--panel);
    color: var(--ink-soft);
    border-radius: var(--r-md);
    cursor: pointer;
    transition:
      color 0.15s ease,
      border-color 0.15s ease;
  }
  .copy:hover {
    color: var(--accent);
    border-color: var(--accent);
  }
  .copy.done {
    color: var(--pass);
    border-color: var(--pass);
  }
</style>
