// color.js — parse/format de HEX e conversões de espaço de cor.
// Funções puras, sem UI e sem dependências externas.
//
// Espaços envolvidos:
//   sRGB (0–255)  ⇄  linear  ⇄  XYZ (D65)  ⇄  OKLab  ⇄  OKLCH
//
// OKLCH é usado para gerar sugestões de ajuste porque sua luminosidade (L)
// é perceptualmente uniforme: mover L clareia/escurece de forma previsível
// mantendo matiz (H) e croma (C) o mais próximo possível do original.

// ---------------------------------------------------------------------------
// HEX
// ---------------------------------------------------------------------------

/**
 * Interpreta uma string HEX e devolve { r, g, b } em 0–255.
 * Aceita `#abc`, `#aabbcc`, com ou sem `#`, ignorando espaços e caixa.
 * Devolve `null` se a string não for um HEX válido.
 */
export function parseHex(str) {
  if (typeof str !== 'string') return null
  let hex = str.trim().replace(/^#/, '').toLowerCase()

  if (/^[0-9a-f]{3}$/.test(hex)) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2]
  }
  if (!/^[0-9a-f]{6}$/.test(hex)) return null

  return {
    r: parseInt(hex.slice(0, 2), 16),
    g: parseInt(hex.slice(2, 4), 16),
    b: parseInt(hex.slice(4, 6), 16),
  }
}

/** Formata { r, g, b } (0–255) como `#rrggbb`. Arredonda e faz clamp em 0–255. */
export function formatHex({ r, g, b }) {
  const h = (n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0')
  return `#${h(r)}${h(g)}${h(b)}`
}

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------

export function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n))
}

// sRGB ⇄ linear (canal em 0–1)
function srgbToLinear(c) {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
}

function linearToSrgb(c) {
  return c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055
}

// ---------------------------------------------------------------------------
// sRGB ⇄ OKLCH
// Coeficientes de Björn Ottosson (https://bottosson.github.io/posts/oklab/).
// ---------------------------------------------------------------------------

/** { r, g, b } (0–255) → { l, c, h }. L e C em 0–~1; H em graus 0–360. */
export function srgbToOklch({ r, g, b }) {
  const lr = srgbToLinear(r / 255)
  const lg = srgbToLinear(g / 255)
  const lb = srgbToLinear(b / 255)

  const l_ = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb)
  const m_ = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb)
  const s_ = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb)

  const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_
  const a = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_
  const bb = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_

  const C = Math.sqrt(a * a + bb * bb)
  let H = (Math.atan2(bb, a) * 180) / Math.PI
  if (H < 0) H += 360

  return { l: L, c: C, h: H }
}

/**
 * { l, c, h } → { r, g, b } (0–255).
 * Faz clamp de cada canal em 0–255 (gamut sRGB) — cores fora do gamut são
 * aproximadas pela borda mais próxima em cada eixo.
 */
export function oklchToSrgb({ l: L, c: C, h: H }) {
  const hRad = (H * Math.PI) / 180
  const a = C * Math.cos(hRad)
  const bb = C * Math.sin(hRad)

  const l_ = L + 0.3963377774 * a + 0.2158037573 * bb
  const m_ = L - 0.1055613458 * a - 0.0638541728 * bb
  const s_ = L - 0.0894841775 * a - 1.291485548 * bb

  const l3 = l_ * l_ * l_
  const m3 = m_ * m_ * m_
  const s3 = s_ * s_ * s_

  const lr = 4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3
  const lg = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3
  const lb = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3

  return {
    r: clamp(Math.round(linearToSrgb(lr) * 255), 0, 255),
    g: clamp(Math.round(linearToSrgb(lg) * 255), 0, 255),
    b: clamp(Math.round(linearToSrgb(lb) * 255), 0, 255),
  }
}
