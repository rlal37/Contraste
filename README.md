# Contraste

Teste combinações de cores, compreenda os critérios de acessibilidade (WCAG 2.2)
e encontre alternativas que funcionem — tudo no navegador, sem cadastro e sem
enviar nada a servidor.

> Escolha duas cores, veja onde elas funcionam e encontre uma alternativa acessível.

Mais do que a razão numérica, a ferramenta explica **onde** a combinação pode ser
usada, mostra uma **prévia aplicada** a elementos reais de interface e, quando o
par falha, sugere o **ajuste mínimo** que o torna acessível — sem descaracterizar
a intenção visual.

## Funcionalidades

- Dois campos de cor (texto e fundo) com seletor visual e entrada por HEX.
- Razão de contraste em tempo real sobre um medidor com os limiares WCAG.
- Diagnóstico por contexto e nível: texto comum, texto grande e componentes (AA/AAA).
- Prévia aplicada a título, parágrafo, botões, campo, borda e indicador de foco.
- Inverter cores num clique.
- Até três sugestões de ajuste (ajuste mínimo em OKLCH, mantendo o matiz).
- Comparação lado a lado do original com as sugestões.
- Copiar HEX e variáveis CSS; combinação preservada na URL (link compartilhável).
- Layout responsivo, navegação por teclado e foco visível.

## Stack

[Svelte 5](https://svelte.dev) (runes) + [Vite](https://vitejs.dev). Deploy
estático no GitHub Pages. Sem backend, sem biblioteca de cor externa — a
matemática de contraste e as conversões de espaço de cor são escritas à mão em
[`src/lib/`](src/lib/).

## Desenvolvimento

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm test         # testes do núcleo de contraste (Vitest)
npm run build    # build de produção em dist/
npm run preview  # pré-visualiza o build
```

O núcleo puro fica isolado da UI e é testável sozinho:

- [`src/lib/contrast.js`](src/lib/contrast.js) — luminância, razão, diagnóstico e sugestões.
- [`src/lib/color.js`](src/lib/color.js) — parse/format de HEX e conversões sRGB ↔ OKLCH.

## Deploy

Publicado automaticamente no GitHub Pages a cada push na branch `main`, via
[GitHub Actions](.github/workflows/deploy.yml). O `base` do Vite está fixado em
`/Contraste/` (nome do repositório) em [`vite.config.js`](vite.config.js).

Em produção: <https://rlal37.github.io/Contraste/>

## Licença

MIT.
