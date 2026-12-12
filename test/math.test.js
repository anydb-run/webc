import { afterEach, describe, expect, test } from 'bun:test'
import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import mathml, {
  MATH_CSS,
  MATH_FONT_FAMILY,
  mathFontEnsure,
  mathHeadHtml
} from '../ui/math/_.js'

const ROOT = resolve(import.meta.dirname, '..')

afterEach(() => {
  delete globalThis.document
})

describe('ui/math MathML compiler and WOFF2 font helpers', () => {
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
    expect(err).toEqual([4, '\\unknowncmd'])
  })

  test('ships self-hosted WOFF2 font and idempotently injects head/style tags', () => {
    expect(existsSync(join(ROOT, 'ui', 'math', 'font', 'math.woff2'))).toBe(
      true
    )
    expect(MATH_CSS).toContain(MATH_FONT_FAMILY)

    const head_html = mathHeadHtml('/font/math.woff2')
    expect(head_html).toContain(
      '<link rel="preload" href="/font/math.woff2" as="font" type="font/woff2" crossorigin>'
    )
    expect(head_html).toContain('data-webc-math="1"')
    expect(head_html).toContain(MATH_FONT_FAMILY)

    const head_children = [],
      doc = {
        head: {
          children: head_children,
          append: (el) => head_children.push(el)
        },
        createElement: (tag) => {
          const attrs = new Map()
          return {
            tagName: tag.toUpperCase(),
            attrs,
            textContent: '',
            setAttribute: (k, v) => attrs.set(k, v)
          }
        },
        querySelector: (sel) =>
          sel === 'style[data-webc-math]'
            ? head_children.find((el) => el.attrs.has('data-webc-math')) || null
            : null
      }

    expect(mathFontEnsure('/font/math.woff2', doc)).toBe(true)
    expect(head_children.length).toBe(1)
    expect(head_children[0].attrs.get('data-webc-math')).toBe('1')
    expect(head_children[0].textContent).toContain('/font/math.woff2')
    expect(mathFontEnsure('/font/math.woff2', doc)).toBe(false)
    expect(head_children.length).toBe(1)
  })
})
