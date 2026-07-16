// contrast.js — lógica de contraste WCAG 2.2 (funções puras, sem UI).
//
// Referência: https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio
//
// Limiares (razão mínima):
//   Texto comum ............. AA 4.5:1   AAA 7:1
//   Texto grande ............ AA 3:1     AAA 4.5:1
//   Componentes/gráficos .... AA 3:1     (sem AAA)
//
// Texto grande = ≥ 18pt normal ou ≥ 14pt bold (≈ 24px / 18.66px).

import { srgbToOklch, oklchToSrgb, formatHex } from './color.js'

// ---------------------------------------------------------------------------
// Luminância e razão
// ---------------------------------------------------------------------------

/**
 * Luminância relativa (WCAG) de uma cor sRGB { r, g, b } (0–255).
 * Resultado em 0 (preto) a 1 (branco).
 */
export function relativeLuminance({ r, g, b }) {
  const lin = (c) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  }
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

/**
 * Razão de contraste entre duas cores sRGB, de 1:1 a 21:1.
 * A ordem (fg/bg) não importa — a fórmula é simétrica.
 */
export function contrastRatio(a, b) {
  const la = relativeLuminance(a)
  const lb = relativeLuminance(b)
  const light = Math.max(la, lb)
  const dark = Math.min(la, lb)
  return (light + 0.05) / (dark + 0.05)
}

// ---------------------------------------------------------------------------
// Diagnóstico
// ---------------------------------------------------------------------------

/** Limiares WCAG por contexto e nível. */
export const THRESHOLDS = {
  normalText: { aa: 4.5, aaa: 7 },
  largeText: { aa: 3, aaa: 4.5 },
  graphics: { aa: 3, aaa: null },
}

/**
 * Compara uma razão contra os limiares e devolve pass/fail por contexto/nível.
 * Retorna também a menor razão exigida para "passar em algo" (AA de gráficos),
 * útil para as sugestões.
 */
export function diagnose(ratio) {
  const check = (t) => ({
    aa: ratio >= t.aa,
    aaa: t.aaa == null ? null : ratio >= t.aaa,
  })
  return {
    ratio,
    normalText: check(THRESHOLDS.normalText),
    largeText: check(THRESHOLDS.largeText),
    graphics: check(THRESHOLDS.graphics),
  }
}

// ---------------------------------------------------------------------------
// Sugestões de ajuste
// ---------------------------------------------------------------------------

const EPS = 1e-4

/** Acha a primeira cor que cruza `goal`, partindo de `orig` na direção `dir`. */
function firstCrossing(orig, bg, goal, dir, step) {
  for (let l = orig.l + dir * step; l >= -EPS && l <= 1 + EPS; l += dir * step) {
    const rgb = oklchToSrgb({ l, c: orig.c, h: orig.h })
    const ratio = contrastRatio(rgb, bg)
    if (ratio >= goal) {
      return { rgb, hex: formatHex(rgb), ratio, deltaL: Math.abs(l - orig.l) }
    }
  }
  return null
}

/**
 * Gera até 3 sugestões de cor de primeiro plano que atingem (no mínimo)
 * `targetRatio` contra o fundo, mexendo o mínimo possível.
 *
 * Estratégia: no espaço OKLCH, varre a luminosidade (L) do fg em passos finos,
 * mantendo H e C do original. Busca a primeira cor que cruza cada "meta" em
 * cada direção (escurecer/clarear). As metas são o próprio alvo (ajuste mínimo)
 * e um nível confortável (7:1, AAA) — dando ao usuário "passa raspando" e
 * "passa com folga". Ordena por proximidade (ΔL) da cor original, remove HEX
 * repetidos e devolve no máximo 3.
 *
 * @param {{r,g,b}} fg   cor de primeiro plano original
 * @param {{r,g,b}} bg   cor de fundo (fixa)
 * @param {number} targetRatio  razão-alvo (ex.: 4.5 para texto comum AA)
 * @returns {Array<{ rgb, hex, ratio, deltaL }>}
 */
export function suggestAdjustments(fg, bg, targetRatio) {
  const orig = srgbToOklch(fg)
  const step = 0.004 // passo fino de L (0..1)

  // Metas: o alvo e um patamar confortável acima dele (sem passar de 21).
  const comfortable = Math.min(21, Math.max(targetRatio + 1.5, 7))
  const goals = comfortable > targetRatio ? [targetRatio, comfortable] : [targetRatio]

  const found = []
  for (const goal of goals) {
    for (const dir of [-1, +1]) {
      const c = firstCrossing(orig, bg, goal, dir, step)
      if (c) found.push(c)
    }
  }

  // Ordena por menor mudança e remove HEX repetidos.
  found.sort((a, b) => a.deltaL - b.deltaL)
  const seen = new Set()
  const unique = []
  for (const c of found) {
    if (seen.has(c.hex)) continue
    seen.add(c.hex)
    unique.push(c)
  }
  return unique.slice(0, 3)
}
