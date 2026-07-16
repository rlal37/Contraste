# Contraste

Teste combinações de cores, compreenda os critérios de acessibilidade e encontre alternativas que funcionem.

Versão 0.1 · julho de 2026

## Proposta

Uma ferramenta gratuita, aberta e executada no navegador para avaliar o contraste entre duas cores. Além de mostrar a razão numérica, ela explica onde a combinação pode ser usada, apresenta exemplos de interface e sugere ajustes acessíveis sem descaracterizar a intenção visual.

| Público | Modelo | Uso |
|---|---|---|
| Designers e desenvolvedores | Gratuito e código aberto | Sem cadastro e processamento local |

## 1. O que é a ferramenta

Contraste é um verificador e explorador de combinações cromáticas para interfaces digitais. O usuário escolhe uma cor de primeiro plano e uma cor de fundo e recebe, em tempo real, a razão de contraste, os contextos em que a combinação atende aos critérios de acessibilidade e uma prévia aplicada a elementos reais.

A proposta é apoiar decisões, não apenas emitir um resultado binário. Quando uma combinação falha, a ferramenta deve mostrar a alteração mínima necessária para que ela funcione.

> Escolha duas cores, veja onde elas funcionam e encontre uma alternativa acessível.

## 2. Funcionalidades

| Funcionalidade | Descrição |
|---|---|
| **Seleção de cores** | Seletor visual e entrada por HEX para primeiro plano e fundo. |
| **Cálculo imediato** | Razão de contraste atualizada a cada alteração. |
| **Diagnóstico contextual** | Resultado para texto comum, texto grande, componentes gráficos e níveis AA/AAA. |
| **Prévia aplicada** | Exemplos de título, parágrafo, botão, campo, borda e indicador de foco. |
| **Inverter cores** | Troca rápida entre primeiro plano e fundo. |
| **Sugestões acessíveis** | Alternativas próximas que atingem o contraste necessário. |
| **Comparação** | Original e sugestões lado a lado, com código e razão. |
| **Copiar e compartilhar** | Cópia de HEX e CSS; combinação preservada na URL. |
| **Interface acessível** | Navegação por teclado, foco visível e feedback que não depende apenas de cor. |

## 3. MVP

A primeira versão deve resolver uma tarefa: avaliar um par de cores e, quando necessário, ajustá-lo até que possa ser usado de forma acessível. Não será um gerenciador de paletas.

### Incluído na primeira versão

- Dois campos de cor: primeiro plano e fundo.
- Entrada por seletor visual e HEX.
- Razão de contraste em tempo real.
- Diagnóstico por contexto e nível.
- Prévia em texto, botão e campo.
- Comando para inverter as cores.
- Até três sugestões de ajuste.
- Cópia de HEX e variáveis CSS.
- Estado da análise salvo na URL.
- Layout responsivo e navegação por teclado.
- Processamento local e link para o código.

### Critérios utilizados

| Contexto | AA | AAA |
|---|---|---|
| Texto comum | 4,5:1 | 7:1 |
| Texto grande | 3:1 | 4,5:1 |
| Componentes e gráficos essenciais | 3:1 | — |

### Fora do MVP

- Paletas completas e histórico.
- Extração de cores de imagens.
- Simulação de daltonismo.
- Análise de páginas por URL.
- Tokens, plugins, APCA ou contas.

### Definição de sucesso

Uma pessoa consegue inserir duas cores, compreender o resultado, testar uma alternativa e copiar os códigos em menos de um minuto, sem tutorial, cadastro ou envio de dados.

---

**Referência técnica:** [WCAG 2.2 — W3C](https://www.w3.org/TR/WCAG22/)
