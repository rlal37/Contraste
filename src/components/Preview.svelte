<script>
  // Espécime: o par de cores vivendo em elementos reais de interface.
  // O painel inteiro é pintado com o fundo; o texto usa o primeiro plano.
  let { fg, bg } = $props()
</script>

<section class="preview" aria-label="Prévia aplicada">
  <span class="eyebrow">Prévia</span>

  <div class="canvas" style="--fg: {fg}; --bg: {bg}">
    <p class="kicker">Estudo de caso</p>
    <h3 class="title">O texto respira sobre o fundo?</h3>
    <p class="body">
      Um parágrafo de exemplo mostra como as duas cores se comportam num bloco
      corrido de leitura — o teste real de qualquer combinação para texto.
    </p>

    <div class="controls">
      <button class="btn-solid" type="button">Ação primária</button>
      <button class="btn-outline" type="button">Ação secundária</button>
    </div>

    <label class="field-demo">
      <span class="field-label">Campo de entrada</span>
      <input type="text" value="Texto digitado" readonly aria-label="Campo de exemplo" />
    </label>

    <div class="divider"></div>
    <p class="focus-hint">
      Exemplo de <a href="#prévia" class="link">link com foco</a> e indicador visível.
    </p>
  </div>
</section>

<style>
  .preview {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .canvas {
    background: var(--bg);
    color: var(--fg);
    border: 1px solid var(--line);
    border-radius: var(--r-lg);
    padding: clamp(1.5rem, 4vw, 2.5rem);
    box-shadow: var(--shadow-sm);
  }

  .kicker {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    opacity: 0.75;
    margin-bottom: 0.5rem;
  }
  .title {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: clamp(1.5rem, 4vw, 2.1rem);
    color: var(--fg);
    margin-bottom: 0.6rem;
  }
  .body {
    font-size: 1rem;
    max-width: 52ch;
    margin-bottom: 1.4rem;
  }

  .controls {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-bottom: 1.4rem;
  }
  .btn-solid {
    background: var(--fg);
    color: var(--bg);
    border: 2px solid var(--fg);
    border-radius: var(--r-md);
    padding: 0.6rem 1.2rem;
    font-weight: 600;
    font-size: 0.95rem;
    cursor: pointer;
  }
  .btn-outline {
    background: transparent;
    color: var(--fg);
    border: 2px solid var(--fg);
    border-radius: var(--r-md);
    padding: 0.6rem 1.2rem;
    font-weight: 600;
    font-size: 0.95rem;
    cursor: pointer;
  }

  .field-demo {
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    margin-bottom: 1.4rem;
  }
  .field-label {
    font-size: 0.8rem;
    opacity: 0.8;
  }
  .field-demo input {
    background: transparent;
    color: var(--fg);
    border: 1.5px solid var(--fg);
    border-radius: var(--r-md);
    padding: 0.55rem 0.8rem;
    font-family: var(--font-body);
    font-size: 0.95rem;
    max-width: 20rem;
    opacity: 0.95;
  }

  .divider {
    height: 1.5px;
    background: var(--fg);
    opacity: 0.35;
    margin: 0 0 1rem;
  }
  .focus-hint {
    font-size: 0.9rem;
    opacity: 0.9;
  }
  .link {
    color: var(--fg);
    text-underline-offset: 3px;
  }
  /* O foco dentro do espécime usa a própria cor de primeiro plano,
     provando o contraste do indicador. */
  .canvas :focus-visible {
    outline: 3px solid var(--fg);
    outline-offset: 3px;
  }
</style>
