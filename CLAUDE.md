# CLAUDE.md — Contraste

Contexto de projeto para o Claude Code. Ler antes de começar a codar.

## O que é

**Contraste** é uma ferramenta gratuita, de código aberto e executada inteiramente no navegador para testar combinações de cores e avaliar contraste de acessibilidade. Além da razão numérica, ela explica **onde** a combinação pode ser usada, mostra uma prévia aplicada a elementos reais de interface e sugere ajustes mínimos quando a combinação falha.

A proposta é apoiar decisão — não emitir apenas um resultado binário (passou/reprovou).

## Público, modelo, uso

- **Público:** designers e desenvolvedores.
- **Modelo:** gratuito e código aberto.
- **Uso:** sem cadastro, processamento 100% local (nada é enviado a servidor).

## Stack

**Svelte 5 (runes) + Vite.** Deploy estático no GitHub Pages.

Racional: a computação é leve (matemática de contraste, função pura), mas a UI é fortemente reativa — duas cores de entrada disparam uma cascata de valores derivados (razão, AA/AAA por contexto, prévia, sugestões, comparação) que precisam atualizar juntos. Svelte resolve essa reatividade sem plumbing manual de DOM, compila pra um bundle minúsculo e mantém o deploy estático simples, como nos outros tools (junta-pdf, Vetoriza).

- Sem backend. Tudo client-side.
- Preferir dependências mínimas — a lógica de contraste e de sugestão é escrita à mão, sem biblioteca de cor externa (a menos que haja motivo forte).
- `$state` para as entradas (as duas cores); `$derived` para TUDO que decorre delas. Se algo repinta manualmente, provavelmente devia ser `$derived`.

### Deploy no GitHub Pages — pulo do gato

Vite quebra os caminhos de assets no Pages se o `base` não for setado. No `vite.config.js`:

```js
export default defineConfig({
  plugins: [svelte()],
  base: '/contraste/',   // = nome do repositório
})
```

Deploy via GitHub Actions (workflow de Pages) ou `gh-pages` na pasta `dist/`. Confirmar o nome real do repo antes de fixar o `base`.

## Escopo do MVP

A primeira versão resolve **uma** tarefa: avaliar um par de cores e, quando necessário, ajustá-lo até que possa ser usado de forma acessível. **Não é** um gerenciador de paletas.

### Incluído no MVP

- Dois campos de cor (primeiro plano e fundo) — seletor visual + entrada HEX.
- Razão de contraste em tempo real, recalculada a cada alteração.
- Diagnóstico contextual: texto comum, texto grande, componentes gráficos essenciais, níveis AA/AAA.
- Prévia aplicada: título, parágrafo, botão, campo, borda, indicador de foco.
- Inverter cores (troca rápida entre primeiro plano e fundo).
- Até três sugestões de ajuste acessível (alternativas próximas que atingem o contraste necessário).
- Comparação lado a lado: original vs. sugestões, com código e razão.
- Copiar HEX e variáveis CSS.
- Estado da análise salvo na URL (combinação compartilhável por link).
- Layout responsivo e navegação por teclado.
- Interface acessível: foco visível, feedback que não depende só de cor.
- Processamento local + link para o código-fonte.

### Fora do MVP — não construir agora

- Paletas completas e histórico.
- Extração de cores de imagens.
- Simulação de daltonismo.
- Análise de páginas por URL.
- Tokens de design, plugins, APCA ou contas de usuário.

## Critérios de contraste (WCAG 2.2)

| Contexto | AA | AAA |
|---|---|---|
| Texto comum | 4,5:1 | 7:1 |
| Texto grande | 3:1 | 4,5:1 |
| Componentes e gráficos essenciais | 3:1 | — |

Referência técnica: https://www.w3.org/TR/WCAG22/

**Texto grande** = ≥ 18pt normal ou ≥ 14pt bold (≈ 24px / 18.66px).

## Núcleo técnico

Isolar a lógica pura num módulo sem UI (ex: `src/lib/contrast.js`), fácil de testar:

- **Luminância relativa** (WCAG): linearizar cada canal sRGB, aplicar coeficientes 0.2126 R / 0.7152 G / 0.0722 B.
- **Razão de contraste**: `(L_claro + 0.05) / (L_escuro + 0.05)`, resultado de 1 a 21.
- **Diagnóstico**: comparar a razão contra os limiares da tabela acima → objeto com pass/fail por contexto e nível.
- **Sugestões**: ajustar luminosidade da cor de primeiro plano (espaço OKLCH ou HSL) em passos pequenos, mantendo matiz/croma o mais próximo possível do original, até cruzar o limiar alvo. Retornar até 3 candidatas ordenadas por proximidade da cor original.

Regra de ouro do produto: **quando falha, mostrar a alteração mínima que faz funcionar.** A sugestão não pode descaracterizar a intenção visual — mexer o mínimo.

## Definição de sucesso

Uma pessoa consegue inserir duas cores, compreender o resultado, testar uma alternativa e copiar os códigos em **menos de um minuto**, sem tutorial, cadastro ou envio de dados.

## Ambição de design

UI com caráter e identidade visual impactante — não um formulário genérico. Isso vem de CSS, tipografia, cor, ritmo de microinterações e atenção ao detalhe, não da stack. Investir aqui.

- A própria ferramenta deve ser um exemplo de acessibilidade impecável (é o assunto dela).
- Prévia e resultados devem responder instantaneamente — a sensação de "vivo" é parte da usabilidade.
- Usar revisão por screenshot (Playwright/Chromium) pra autocrítica de UI antes de considerar uma tela pronta — como no redesign do junta-pdf.

## Convenções de trabalho

- Comunicação em português (pt-BR).
- Preferir soluções enxutas / sem dependências pesadas.
- Manter a lógica de contraste separada da UI (testável isoladamente).

### Skills

Para qualquer trabalho de UI, layout, tipografia, cor ou aparência dos componentes deste projeto, **usar a skill `frontend-design`**. A ambição de design (UI com caráter, identidade visual impactante) depende disso — invocar a skill antes de construir ou revisar qualquer tela.

## Estrutura de arquivos sugerida

```
contraste/
├── index.html
├── vite.config.js
├── package.json
├── src/
│   ├── main.js
│   ├── App.svelte
│   ├── lib/
│   │   ├── contrast.js        # luminância, razão, diagnóstico, sugestões (puro)
│   │   └── color.js           # parse/format HEX, conversões de espaço de cor
│   └── components/
│       ├── ColorInput.svelte
│       ├── RatioReadout.svelte
│       ├── DiagnosticTable.svelte
│       ├── Preview.svelte
│       ├── Suggestions.svelte
│       └── Comparison.svelte
├── CLAUDE.md
├── ESPECIFICACAO_MVP.md
└── README.md
```

## Documento de referência

Ver `ESPECIFICACAO_MVP.md` neste mesmo repositório para a especificação completa (proposta, funcionalidades detalhadas, MVP).
