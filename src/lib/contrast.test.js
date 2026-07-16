import { describe, it, expect } from 'vitest'
import {
  relativeLuminance,
  contrastRatio,
  diagnose,
  suggestAdjustments,
  THRESHOLDS,
} from './contrast.js'
import { parseHex, formatHex, srgbToOklch, oklchToSrgb } from './color.js'

const WHITE = { r: 255, g: 255, b: 255 }
const BLACK = { r: 0, g: 0, b: 0 }

describe('parseHex / formatHex', () => {
  it('interpreta formas #abc, #aabbcc, sem #, com espaços e caixa', () => {
    expect(parseHex('#fff')).toEqual(WHITE)
    expect(parseHex('ffffff')).toEqual(WHITE)
    expect(parseHex('  #FfFfFf ')).toEqual(WHITE)
    expect(parseHex('#000000')).toEqual(BLACK)
    expect(parseHex('#ff0000')).toEqual({ r: 255, g: 0, b: 0 })
    expect(parseHex('#abc')).toEqual({ r: 0xaa, g: 0xbb, b: 0xcc })
  })

  it('devolve null para entradas inválidas', () => {
    expect(parseHex('#gggggg')).toBeNull()
    expect(parseHex('#12345')).toBeNull()
    expect(parseHex('xyz')).toBeNull()
    expect(parseHex('')).toBeNull()
    expect(parseHex(null)).toBeNull()
  })

  it('formata de volta para #rrggbb com clamp', () => {
    expect(formatHex(WHITE)).toBe('#ffffff')
    expect(formatHex(BLACK)).toBe('#000000')
    expect(formatHex({ r: 300, g: -5, b: 128 })).toBe('#ff0080')
  })
})

describe('relativeLuminance', () => {
  it('extremos', () => {
    expect(relativeLuminance(WHITE)).toBeCloseTo(1, 5)
    expect(relativeLuminance(BLACK)).toBeCloseTo(0, 5)
  })
})

describe('contrastRatio', () => {
  it('preto sobre branco = 21:1', () => {
    expect(contrastRatio(BLACK, WHITE)).toBeCloseTo(21, 2)
  })

  it('branco sobre branco = 1:1', () => {
    expect(contrastRatio(WHITE, WHITE)).toBeCloseTo(1, 5)
  })

  it('é simétrica (ordem não importa)', () => {
    expect(contrastRatio(BLACK, WHITE)).toBeCloseTo(contrastRatio(WHITE, BLACK), 10)
  })

  it('#767676 sobre branco ≈ 4.54 (limiar AA de texto comum)', () => {
    expect(contrastRatio(parseHex('#767676'), WHITE)).toBeCloseTo(4.54, 1)
  })
})

describe('diagnose', () => {
  it('classifica 21:1 como aprovado em tudo', () => {
    const d = diagnose(21)
    expect(d.normalText).toEqual({ aa: true, aaa: true })
    expect(d.largeText).toEqual({ aa: true, aaa: true })
    expect(d.graphics).toEqual({ aa: true, aaa: null })
  })

  it('classifica 1:1 como reprovado em tudo', () => {
    const d = diagnose(1)
    expect(d.normalText).toEqual({ aa: false, aaa: false })
    expect(d.largeText).toEqual({ aa: false, aaa: false })
    expect(d.graphics).toEqual({ aa: false, aaa: null })
  })

  it('4.5:1 passa em texto comum AA mas não em AAA', () => {
    const d = diagnose(4.5)
    expect(d.normalText.aa).toBe(true)
    expect(d.normalText.aaa).toBe(false)
    expect(d.largeText.aa).toBe(true)
    expect(d.largeText.aaa).toBe(true) // exatamente no limiar AAA de texto grande
  })

  it('3:1 passa em texto grande AA e gráficos, falha em texto comum', () => {
    const d = diagnose(3)
    expect(d.normalText.aa).toBe(false)
    expect(d.largeText.aa).toBe(true)
    expect(d.graphics.aa).toBe(true)
  })

  it('limiares expostos batem com a tabela WCAG', () => {
    expect(THRESHOLDS.normalText).toEqual({ aa: 4.5, aaa: 7 })
    expect(THRESHOLDS.largeText).toEqual({ aa: 3, aaa: 4.5 })
    expect(THRESHOLDS.graphics).toEqual({ aa: 3, aaa: null })
  })
})

describe('srgbToOklch / oklchToSrgb (ida e volta)', () => {
  it('faz round-trip aproximado para cores dentro do gamut', () => {
    for (const hex of ['#3366cc', '#e91e63', '#2a9d8f', '#808080', '#123456']) {
      const rgb = parseHex(hex)
      const back = oklchToSrgb(srgbToOklch(rgb))
      expect(back.r).toBeCloseTo(rgb.r, -0.5)
      expect(back.g).toBeCloseTo(rgb.g, -0.5)
      expect(back.b).toBeCloseTo(rgb.b, -0.5)
    }
  })
})

describe('suggestAdjustments', () => {
  it('devolve até 3 candidatas que de fato atingem o alvo', () => {
    const fg = parseHex('#999999') // cinza médio sobre branco ~ 2.85:1 (falha AA)
    const bg = WHITE
    const target = THRESHOLDS.normalText.aa // 4.5
    const out = suggestAdjustments(fg, bg, target)

    expect(out.length).toBeGreaterThan(0)
    expect(out.length).toBeLessThanOrEqual(3)
    for (const c of out) {
      expect(c.ratio).toBeGreaterThanOrEqual(target - 1e-6)
      expect(c.hex).toMatch(/^#[0-9a-f]{6}$/)
    }
  })

  it('ordena por menor mudança de luminosidade (proximidade)', () => {
    const out = suggestAdjustments(parseHex('#999999'), WHITE, 4.5)
    for (let i = 1; i < out.length; i++) {
      expect(out[i].deltaL).toBeGreaterThanOrEqual(out[i - 1].deltaL)
    }
  })

  it('a sugestão mais próxima muda pouco a luminosidade', () => {
    const out = suggestAdjustments(parseHex('#999999'), WHITE, 4.5)
    expect(out[0].deltaL).toBeLessThan(0.3)
  })

  it('não gera HEX duplicados', () => {
    const out = suggestAdjustments(parseHex('#777777'), WHITE, 4.5)
    const hexes = out.map((c) => c.hex)
    expect(new Set(hexes).size).toBe(hexes.length)
  })

  it('oferece uma opção com folga além do mínimo (alvo AA → alguma ≥ 7)', () => {
    // Cinza claro sobre branco: escurecer é a única direção útil, mas ainda
    // assim deve haver o ajuste mínimo (≥4.5) e um confortável (≥7).
    const out = suggestAdjustments(parseHex('#8c8c96'), WHITE, 4.5)
    expect(out.length).toBeGreaterThanOrEqual(2)
    expect(out.some((c) => c.ratio >= 7)).toBe(true)
  })
})
