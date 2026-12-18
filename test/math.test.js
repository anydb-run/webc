import { describe, expect, test } from 'bun:test'
import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import {
  ERR_EXTRA_END,
  ERR_EXTRA_RIGHT,
  ERR_MISSING_BRACE,
  ERR_MISSING_END,
  ERR_MISSING_RIGHT,
  ERR_UNEXPECTED_TOKEN,
  ERR_UNKNOWN_CMD
} from '../ui/math/const/err.js'
import mathml, {
  MATH_CSS,
  MATH_CSS_URL,
  MATH_FONT_FAMILY,
  mathFontEnsure,
  mathHeadHtml
} from '../ui/math/_.js'
import { makeDomShim } from './helper/dom.js'

const ROOT = resolve(import.meta.dirname, '..')

describe('ui/math MathML compiler and dynamic CSS helpers', () => {
  test('compiles LaTeX expressions into native MathML with TeX annotation', () => {
    const inline_ml = mathml('E = mc^2'),
      block_ml = mathml(String.raw`\frac{a+b}{c} + \sqrt[3]{x}`, true),
      mat_ml = mathml(
        String.raw`\begin{cases} x, & x \ge 0 \\ -x, & x < 0 \end{cases}`,
        true
      )

    expect(inline_ml).toContain('xmlns="http://www.w3.org/1998/Math/MathML"')
    expect(inline_ml).not.toContain('display="block"')
    expect(inline_ml).toContain('<msup><mi>c</mi><mn>2</mn></msup>')
    expect(inline_ml).toContain(
      '<annotation encoding="application/x-tex">E = mc^2</annotation>'
    )

    expect(block_ml).toContain('display="block"')
    expect(block_ml).toContain('<mfrac>')
    expect(block_ml).toContain('<mroot>')

    expect(mat_ml).toContain('<mtable')
    expect(mat_ml).toContain('≥')
    const det = mathml(String.raw`\begin{vmatrix}a&b\\c&d\end{vmatrix}`)
    expect(det.split('<mo>|</mo>')).toHaveLength(3)
  })

  test('renders integral limits, Greek symbols, and rejects unknown commands with ERR code', () => {
    const int_ml = mathml(String.raw`\int_0^\infty e^{-\alpha x^2}\,dx`, true)
    expect(int_ml).toContain('∫')
    expect(int_ml).toContain('∞')
    expect(int_ml).toContain('α')

    let err
    try {
      mathml(String.raw`\unknowncmd{1}`)
    } catch (e) {
      err = e
    }
    expect(err).toEqual([ERR_UNKNOWN_CMD, '\\unknowncmd'])
  })

  test('distinguishes single arguments from decimal runs and Unicode symbols', () => {
    const html = mathml('\\frac12+12.34+.5+x^12+𝛼')
    expect(html).toContain('<mfrac><mn>1</mn><mn>2</mn></mfrac>')
    expect(html).toContain('<mn>12.34</mn><mo>+</mo><mn>.5</mn>')
    expect(html).toContain('<msup><mi>x</mi><mn>1</mn></msup><mn>2</mn>')
    expect(html).toContain('<mo>𝛼</mo>')
    const digits = '9'.repeat(16000)
    expect(mathml('x^1' + digits)).toContain('</msup><mn>' + digits + '</mn>')
  })

  test('handles nested raw text, line breaks, escaping and annotations', () => {
    const html = mathml(String.raw`\textbf{a {b} <&"\\c}` + '\r\n\rx')
    expect(html).toContain(
      '<mtext>a\u00a0{b}\u00a0&lt;&amp;&quot;</mtext><mspace linebreak="newline"></mspace><mtext>c</mtext>'
    )
    expect(html).toContain('c} x</annotation>')
    expect(mathml(String.raw`\text{a\}b}x`)).toContain(
      String.raw`<mtext>a\}b</mtext><mi>x</mi>`
    )
  })

  test('shares script handling across accents and limits without mutating symbol nodes', () => {
    expect(mathml(String.raw`\mathbf{\alpha x^2}\alpha`)).toContain(
      '<mi mathvariant="bold">α</mi><msup><mi mathvariant="bold">x</mi><mn>2</mn></msup><mi>α</mi>'
    )
    expect(mathml(String.raw`\left(\widehat{A}_b\right)^2`)).toContain(
      '<msub><mover><mi>A</mi><mo>^</mo></mover><mi>b</mi></msub>'
    )
    expect(mathml(String.raw`\sum_i^n`)).toContain('<munderover>')
    expect(mathml(String.raw`\sum\nolimits_i^n`)).toContain('<msubsup>')
    expect(mathml(String.raw`\int\limits_0`)).toContain('<munder>')
    expect(mathml(String.raw`\mathbf{\pmod{3}}`)).toContain(
      '<mn mathvariant="bold">3</mn>'
    )
    expect(mathml("f''")).toContain('<msup><mi>f</mi><mo>′′</mo></msup>')
  })

  test('handles row spacing and keeps empty trailing matrix cells', () => {
    const html = mathml(String.raw`\begin{aligned}x\\[2pt]a&=b&\end{aligned}`)
    expect(html).toContain('columnalign="right left right"')
    expect(html.split('<mtr>')).toHaveLength(3)
    expect(html.split('<mtd')).toHaveLength(5)
    expect(html).not.toContain('<mn>2</mn>')
  })

  test('rejects unexpected closers and incomplete expressions with parser errors', () => {
    for (const [tex, code] of [
      ['a}b', ERR_UNEXPECTED_TOKEN],
      ['x_}', ERR_UNEXPECTED_TOKEN],
      ['x^', ERR_UNEXPECTED_TOKEN],
      ['{x', ERR_MISSING_BRACE],
      [String.raw`\right)x`, ERR_EXTRA_RIGHT],
      [String.raw`\left(x`, ERR_MISSING_RIGHT],
      [String.raw`\sqrt[3`, ERR_MISSING_BRACE],
      [String.raw`\text{`.repeat(8000), ERR_MISSING_BRACE],
      [String.raw`\begin{matrix}a`, ERR_MISSING_END],
      [String.raw`\begin{matrix}a\end{cases}`, ERR_EXTRA_END]
    ]) {
      let err
      try {
        mathml(tex)
      } catch (e) {
        err = e
      }
      expect(err?.[0], tex.slice(0, 30)).toBe(code)
    }
  })

  test('loads external math CSS dynamically without bundling local WOFF2 files', () => {
    expect(existsSync(join(ROOT, 'ui', 'math', 'font'))).toBe(false)
    expect(MATH_FONT_FAMILY).toBe('m')
    expect(MATH_CSS_URL).toBe('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
    expect(MATH_CSS).toContain('font-family:m,')
    expect(MATH_CSS).toContain('overflow:visible')
    expect(MATH_CSS).not.toContain('overflow-x:auto')

    const head_html = mathHeadHtml()
    expect(head_html).toContain(
      '<link rel="stylesheet" href="' + MATH_CSS_URL + '" data-webc-math="1">'
    )
    expect(head_html).toContain('<style data-webc-math="1">')
    expect(head_html).toContain(MATH_CSS)

    const doc = makeDomShim(),
      head_children = doc.head.children
    doc.head.querySelector = (selector) =>
      head_children.find(
        (el) =>
          selector === el.tagName.toLowerCase() + '[data-webc-math]' &&
          el.hasAttribute('data-webc-math')
      ) ?? null

    expect(mathFontEnsure('', doc)).toBe(true)
    expect(head_children.length).toBe(2)
    expect(head_children[0].tagName).toBe('LINK')
    expect(head_children[0].attrs.get('rel')).toBe('stylesheet')
    expect(head_children[0].attrs.get('href')).toBe(MATH_CSS_URL)
    expect(head_children[0].attrs.get('data-webc-math')).toBe('1')
    expect(head_children[1].tagName).toBe('STYLE')
    expect(head_children[1].attrs.get('data-webc-math')).toBe('1')
    expect(head_children[1].textContent).toBe(MATH_CSS)

    expect(mathFontEnsure('', doc)).toBe(false)
    expect(head_children.length).toBe(2)

    expect(mathFontEnsure('https://example.com/math.css', doc)).toBe(false)
    expect(head_children[0].attrs.get('href')).toBe(
      'https://example.com/math.css'
    )
    doc.head.replaceChildren()
    expect(mathFontEnsure('', doc)).toBe(true)
    expect(doc.head.children.length).toBe(2)
  })
})
