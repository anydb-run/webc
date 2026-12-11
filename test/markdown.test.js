import { describe, expect, test } from 'bun:test'
import { readdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join, resolve } from 'node:path'
import read from '@1-/read'
import render, { mdBrief, parse, toHtml } from '../ui/markdown/_.js'
import {
  MD_ENSURE_FONT,
  MD_HREF_PREFIX,
  MD_HREF_RESOLVE,
  MD_MATH_RENDER,
  MD_SRC_PREFIX,
  MD_STRIP_H1
} from '../ui/markdown/const.js'
import { safeHtml, safeUrl } from '../ui/markdown/safe.js'
import { streamParse } from '../ui/markdown/stream.js'
import {
  isExtUrl,
  isRelUrl,
  resolveHref,
  urlResolve
} from '../ui/markdown/url.js'
import mathml from '../ui/math/_.js'

const ROOT = resolve(import.meta.dirname, '..'),
  { parseSync } = createRequire(join(ROOT, 'pkg', 'compile', 'package.json'))(
    'oxc-parser'
  ),
  MD_DIR = join(ROOT, 'ui', 'markdown'),
  walkAst = (node, fn) => {
    if (!node || typeof node !== 'object') return
    if (Array.isArray(node)) {
      node.forEach((c) => walkAst(c, fn))
      return
    }
    fn(node)
    for (const k of Object.keys(node)) {
      if (k === 'type' || k === 'start' || k === 'end') continue
      const v = node[k]
      if (v && typeof v === 'object') walkAst(v, fn)
    }
  }

describe('ui/markdown zero-regex state machine parser', () => {
  test('contains zero regular expression literals or RegExp calls across all ui/markdown/*.js files', async () => {
    const js_li = readdirSync(MD_DIR).filter((f) => f.endsWith('.js'))
    expect(js_li.length).toBeGreaterThan(5)

    for (const file of js_li) {
      const code = await read(join(MD_DIR, file)),
        { program, errors } = parseSync(file, code, { sourceType: 'module' })
      expect(errors).toEqual([])
      walkAst(program, (node) => {
        expect(Boolean(node.regex)).toBe(false)
        if (node.type === 'Identifier') {
          expect(node.name).not.toBe('RegExp')
        }
      })
    }
  })

  test('parses headings, TOC anchors, frontmatter, lists, tasks, tables, code blocks, and alerts', () => {
    const md = `---
title: Ignored
date: 2026-12-06
author: Ann
tag: #webc #ssg
publish: false
extra: x
---

# Ignored H1 When Meta Sets Title

## Overview

Hello **world**, _italic_, ~~strike~~, \`a < b\`.

- [ ] Todo task
- [x] Done task

1. First
2. Second

| Name | Age | Style |
| :--- | --: | :---: |
| Alice | 20 | Center |

After table without blank line.

> [!NOTE] Important note.

\`\`\`js
const x = "<a>";
\`\`\`
`
    const res = toHtml(md, [[MD_STRIP_H1, true]])
    expect(res.meta).toEqual({
      date: '2026-12-06',
      author: 'Ann',
      tag_li: ['webc', 'ssg'],
      publish: false
    })
    expect(res.title).toBe('Ignored H1 When Meta Sets Title')
    expect(res.has_math).toBe(false)
    expect(res.toc_li.map((x) => [x.level, x.id, x.text])).toEqual([
      [2, 'overview', 'Overview']
    ])

    expect(res.html).not.toContain('<h1>')
    expect(res.html).toContain('<h2 id="overview">Overview</h2>')
    expect(res.html).toContain('<strong>world</strong>')
    expect(res.html).toContain('<em>italic</em>')
    expect(res.html).toContain('<del>strike</del>')
    expect(res.html).toContain('<code>a &lt; b</code>')
    expect(res.html).toContain('<input type="checkbox" disabled> Todo task')
    expect(res.html).toContain(
      '<input type="checkbox" disabled checked> Done task'
    )
    expect(res.html).toContain('<th class="left">Name</th>')
    expect(res.html).toContain('<th class="right">Age</th>')
    expect(res.html).toContain('<th class="center">Style</th>')
    expect(res.html).toContain('<p>After table without blank line.</p>')
    expect(res.html).toContain(
      '<blockquote class="q note"><b class="qt"><i class="qi"></i>NOTE</b>'
    )
    expect(res.html).toContain(
      '<pre class="MdCode" data-lang="js"><code class="language-js">const x = &quot;&lt;a&gt;&quot;;</code></pre>'
    )
  })

  test('detects has_math accurately without triggering on currency and lazily renders MathML', async () => {
    const price_res = await render('Price is $100 and $200 or $50-$80 today.')
    expect(price_res.has_math).toBe(false)
    expect(price_res.html).not.toContain('<math')
    expect(price_res.html).toContain('$100 and $200')

    const math_md = `Lift($L$) follows $C_L$:

$$
L = \\frac{1}{2} \\rho v^2 S C_L
$$`
    const parsed = parse(math_md)
    expect(parsed.has_math).toBe(true)

    const rendered = await render(math_md, [[MD_ENSURE_FONT, false]])
    expect(rendered.has_math).toBe(true)
    expect(rendered.html).toContain(
      '<math xmlns="http://www.w3.org/1998/Math/MathML">'
    )
    expect(rendered.html).toContain('display="block"')
    expect(rendered.html).toContain('<mfrac>')

    const sync_with_cb = toHtml('Value $x^2$', [
      [MD_MATH_RENDER, (tex, block) => mathml(tex, block)]
    ])
    expect(sync_with_cb.html).toContain('<msup><mi>x</mi><mn>2</mn></msup>')
  })

  test('sanitizes XSS URLs, entities, scripts, and event handlers identically to safe spec', () => {
    expect(safeUrl('javascript:alert(1)')).toBe('')
    expect(safeUrl('java&#10;script:alert(1)')).toBe('')
    expect(safeUrl('vbscript:alert(1)')).toBe('')
    expect(safeUrl('data:text/html,xss')).toBe('')
    expect(safeUrl('中文协议:alert(1)')).toBe('')
    expect(safeUrl('data:image/png;base64,iVBORw0KGgo=')).toContain(
      'data:image/png'
    )
    expect(safeUrl('https://webc.site')).toBe('https://webc.site')
    expect(safeUrl('localhost:8080/index.html')).toBe(
      'localhost:8080/index.html'
    )
    expect(safeUrl('./a:b')).toBe('./a:b')

    expect(safeHtml('<div><script>alert(1)</script><p>hello</p></div>')).toBe(
      '<div><p>hello</p></div>'
    )
    expect(safeHtml('<img src="a.jpg" onerror="alert(1)" onload="x">')).toBe(
      '<img src="a.jpg">'
    )
    expect(safeHtml('<a href="javascript:alert(1)">xss</a>')).toBe('<a>xss</a>')
    expect(safeHtml('<a href="./a:b">ok</a>')).toBe('<a href="./a:b">ok</a>')

    const xss_md = toHtml(
      '[xss](javascript:alert(1)) [e](java&#10;script:x) <http://测试.中文/页> <foo@测试.中文> <foo@bar.com>'
    )
    expect(xss_md.html).not.toContain('javascript:')
    expect(xss_md.html).toContain(
      'http://%E6%B5%8B%E8%AF%95.%E4%B8%AD%E6%96%87/%E9%A1%B5'
    )
    expect(xss_md.html).toContain('&lt;foo@测试.中文&gt;')
    expect(xss_md.html).toContain(
      '<a href="mailto:foo@bar.com">foo@bar.com</a>'
    )
  })

  test('streams chunks deterministically and extracts brief cleanly', () => {
    const sample = '# Hello Title\n\nBody **bold** `code`\n\n- A\n- B\n'
    const [brief, body] = mdBrief(sample)
    expect(brief).toBe('Hello Title')
    expect(body.startsWith('Body **bold**')).toBe(true)

    const full_html = toHtml(sample).html
    let [state, push] = streamParse('')
    for (let i = 0; i < sample.length; i += 3) {
      ;[state, push] = push(sample.slice(i, i + 3))
    }
    expect(state.block_li.length).toBe(parse(sample).block_li.length)
    expect(toHtml(sample.slice(0, sample.length)).html).toBe(full_html)
  })

  test('resolves relative href_prefix and src_prefix without regex and marks external links target="_blank"', () => {
    expect(isExtUrl('https://atomgit.com/anydb/webc')).toBe(true)
    expect(isExtUrl('/zh/doc/dev.html')).toBe(false)
    expect(isRelUrl('./styl.md')).toBe(true)
    expect(isRelUrl('../../skill/js.md#rule')).toBe(true)
    expect(isRelUrl('/zh/')).toBe(false)
    expect(isRelUrl('#anchor')).toBe(false)
    expect(isRelUrl('mailto:hi@webc.site')).toBe(false)

    expect(
      urlResolve(
        'https://atomgit.com/anydb/webc/blob/main/i18n/zh/',
        '../../skill/js.md#top'
      )
    ).toBe('https://atomgit.com/anydb/webc/blob/main/skill/js.md#top')

    const md =
        '[Styl](./styl.md) [Skill](../../skill/js.md) [Mail](mailto:a@b.com) ![Pic](./demo.png)',
      res = toHtml(md, [
        [MD_HREF_PREFIX, 'https://atomgit.com/anydb/webc/blob/main/i18n/zh/'],
        [MD_SRC_PREFIX, 'https://atomgit.com/anydb/webc/raw/main/i18n/zh/'],
        [
          MD_HREF_RESOLVE,
          (raw, is_img) =>
            !is_img && raw === './styl.md' ? '/zh/doc/styl.html' : ''
        ]
      ])

    expect(res.html).toContain('<a href="/zh/doc/styl.html">Styl</a>')
    expect(res.html).not.toContain('href="/zh/doc/styl.html" target="_blank"')
    expect(res.html).toContain(
      '<a href="https://atomgit.com/anydb/webc/blob/main/skill/js.md" target="_blank" rel="noopener noreferrer">Skill</a>'
    )
    expect(res.html).toContain('<a href="mailto:a@b.com">Mail</a>')
    expect(res.html).toContain(
      '<img src="https://atomgit.com/anydb/webc/raw/main/i18n/zh/demo.png" alt="Pic">'
    )
    expect(resolveHref('#sec', { href_prefix: 'https://example.com/' })).toBe(
      '#sec'
    )
  })
})
