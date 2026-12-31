import { describe, expect, test } from 'bun:test'
import { blocksToHtml } from '../ui/markdown/html.js'
import render, { mdBrief, mdOptions, parse, toHtml } from '../ui/markdown/_.js'
import { safeHtml, safeUrl } from '../ui/markdown/safe.js'
import { streamParse } from '../ui/markdown/stream.js'
import {
  isExtUrl,
  isRelUrl,
  resolveHref,
  urlResolve
} from '../ui/markdown/url.js'
import mathml from '../ui/math/_.js'

describe('ui/markdown zero-regex state machine parser', () => {
  test('render captures its options before lazy math loading', async () => {
    const md = '# Original\n\n$x + y$',
      opt = mdOptions().setStripH1(true),
      pending = render(md, opt)
    opt.setStripH1(false)
    expect((await pending).html).not.toContain('<h1')
    expect(toHtml(md, opt).html).toContain('<h1')
    opt.setStripH1(true)
    expect(toHtml(md, mdOptions()).html).toContain('<h1')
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
    const res = toHtml(md, mdOptions().setStripH1(true))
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

    const rendered = await render(math_md, mdOptions().setMathFont(''))
    expect(rendered.has_math).toBe(true)
    expect(rendered.html).toContain('<div class="MdMath MdMathBlock">')
    expect(rendered.html).toContain(
      '<math xmlns="http://www.w3.org/1998/Math/MathML">'
    )
    expect(rendered.html).toContain('display="block"')
    expect(rendered.html).toContain('<mfrac>')

    const sync_with_cb = toHtml(
      'Value $x^2$',
      mdOptions().setMathRender(mathml)
    )
    expect(sync_with_cb.html).toContain('<msup><mi>x</mi><mn>2</mn></msup>')
  })

  test('keeps TeX groups, escaped delimiters and nested links independent', async () => {
    const { html } = await render(
      '[see `a]b`](docs/f(x)) and $\\text{a {b} \\} c} + x_1$.'
    )
    expect(html).toContain('<a href="docs/f(x)">see <code>a]b</code></a>')
    expect(html).toContain('<mtext>a\u00a0{b}\u00a0\\}\u00a0c</mtext>')
    expect(html).toContain('<msub><mi>x</mi><mn>1</mn></msub>')
  })

  test('sanitizes XSS URLs, entities, scripts, and event handlers identically to safe spec', () => {
    for (const url of [
      'javascript:alert(1)',
      'java&#10;script:alert(1)',
      'vbscript:alert(1)',
      'data:text/html,xss',
      '中文协议:alert(1)'
    ])
      expect(safeUrl(url), url).toBe('')
    expect(safeUrl('data:image/png;base64,iVBORw0KGgo=')).toContain(
      'data:image/png'
    )
    for (const url of [
      'https://webc.site',
      'localhost:8080/index.html',
      './a:b'
    ])
      expect(safeUrl(url), url).toBe(url)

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

  test('normalizes mixed line endings once for front matter, headings and streamed input', () => {
    const text = '---\r\nauthor: Li\r---\n# Title\r\n\rBody\rMore',
      [title, body, meta] = mdBrief(text),
      [, push] = streamParse(text.slice(0, 4)),
      [parsed] = push(text.slice(4))
    expect([title, body, meta.author]).toEqual(['Title', 'Body\nMore', 'Li'])
    expect(parsed).toEqual(
      parse(text.replaceAll('\r\n', '\n').replaceAll('\r', '\n'))
    )
  })

  test('list items nest at the parent content column with and without blank lines', () => {
    const tight = toHtml('- Item\n  - [x] Subtask\n- Next').html,
      loose = toHtml('10. First\n\n    - Child\n\n11. Last').html
    expect(tight).toContain(
      '<ul><li><input type="checkbox" disabled checked> Subtask</li></ul></li><li>Next</li>'
    )
    expect(loose).toContain('<ol start="10"><li><p>First</p>')
    expect(loose).toContain('<ul><li>Child</li></ul></li><li><p>Last</p>')
    expect(toHtml('- A\n - B').html).toBe('<ul><li>A</li><li>B</li></ul>')
  })

  test('list content starts after the marker padding, including tab stops', () => {
    for (const gap of ['\n', '\n\n']) {
      const siblings = toHtml('-   A' + gap + '  - B').html,
        ordered = toHtml('1.   A' + gap + '   2. B').html
      expect(siblings).toContain('</li><li>')
      expect(ordered).toContain('</li><li>')
      expect(toHtml('-\tA' + gap + '  - B').html).toBe(siblings)
      expect(toHtml('-   A' + gap + '    - B').html).toContain(
        '<ul><li>B</li></ul></li>'
      )
    }
    expect(toHtml('-    [x] Done').html).toContain('disabled checked')
    expect(toHtml('-     code').html).toContain('<code>code</code>')
  })

  test('table cells keep escaped pipes and code spans intact', () => {
    const { html } = toHtml(
      '| A | B |\n| - | - |\n| a\\|b | `x|y` |\n| lone ` | end |\n| \\|\\` | next |'
    )
    expect(html).toContain('<td>a|b</td><td><code>x|y</code></td>')
    expect(html).toContain('<td>lone `</td><td>end</td>')
    expect(html).toContain('<td>|`</td><td>next</td>')
  })

  test('indented code keeps markup and display math literal', () => {
    const code = '    $$x$$\n\n\t<div>html</div>',
      { html, has_math } = toHtml(code)
    expect(has_math).toBe(false)
    expect(html).toBe(
      '<pre class="MdCode"><code>$$x$$\n\n&lt;div&gt;html&lt;/div&gt;</code></pre>'
    )
    expect(mdBrief('# Title\n\n' + code).slice(0, 2)).toEqual(['Title', code])
    expect(mdBrief('\n\t# Example').slice(0, 2)).toEqual(['', '\t# Example'])
  })

  test('unindented blocks end a list without swallowing lazy continuation lines', () => {
    for (const block of [
      '## Title',
      '> Quote',
      '---',
      '- - -',
      '```js\n1\n```',
      '$$x$$'
    ]) {
      expect(toHtml('- A\ncontinued\n' + block).html).toBe(
        '<ul><li>A<br>continued</li></ul>\n' + toHtml(block).html
      )
    }
  })

  test('nested emphasis consumes a closing run from the inside out', () => {
    for (const [source, html] of [
      ['*a *b**', '<em>a <em>b</em></em>'],
      ['***a***', '<em><strong>a</strong></em>'],
      ['~~a **b**~~', '<del>a <strong>b</strong></del>'],
      ['a**b*c*', 'a**b<em>c</em>'],
      ['a *b _c* d_', 'a <em>b _c</em> d_']
    ])
      expect(toHtml(source).html).toBe('<p>' + html + '</p>')
  })

  test('bracket and code scans skip escapes and preserve later matches', () => {
    expect(toHtml('[a [b] `]`](url)').html).toBe(
      '<p><a href="url">a [b] <code>]</code></a></p>'
    )
    expect(toHtml('[raw [label](url) end').html).toBe(
      '<p>[raw <a href="url">label</a> end</p>'
    )
    expect(toHtml('[id]: /doc\n\n[a\\]b][id]').html).toBe(
      '<p><a href="/doc">a]b</a></p>'
    )
    expect(toHtml('a `x ``y``').html).toBe('<p>a `x <code>y</code></p>')
  })

  test('literal markers merge into the surrounding text', () => {
    for (const text of [
      '*draft and snake_case',
      '[未完成',
      'plain 中文 text'
    ]) {
      const nodes = parse(text).block_li[0][1]
      expect(nodes).toHaveLength(1)
      expect(nodes[0][1]).toBe(text)
    }
  })

  test('link destinations support parentheses, titles and incomplete text', () => {
    for (const url of ['page', '<page>']) {
      expect(toHtml('[id]: ' + url + ' "Title"\n\n[doc][id]').html).toBe(
        '<p><a href="page" title="Title">doc</a></p>'
      )
    }
    expect(toHtml('[API](docs/fn(x) "Example")').html).toBe(
      '<p><a href="docs/fn(x)" title="Example">API</a></p>'
    )
    expect(toHtml('[draft]( [ok](url)').html).toBe(
      '<p>[draft]( <a href="url">ok</a></p>'
    )
  })

  test('nested list and quote ranges stop at the next sibling', () => {
    const html = toHtml('- A\n  > [!NOTE] quoted\n\n  - inner\n- B\n\nEnd').html
    expect(html).toContain('<p>quoted</p></blockquote>')
    expect(html).toEndWith(
      '<ul><li>inner</li></ul></li><li><p>B</p></li></ul>\n<p>End</p>'
    )
  })

  test('brief stops at the first nonblank line and never consumes an unfinished header', () => {
    const text =
      '---  \nauthor: "Li"\ntag:\n - "#one"\n - two words\npublish: FALSE\n...\n\n  # Title  \n\nBody'
    expect(mdBrief(text)).toEqual([
      'Title',
      'Body',
      { author: 'Li', date: '', tag_li: ['one', 'two words'], publish: false }
    ])
    expect(mdBrief('---\ntag: foo #bar\n---')[2].tag_li).toEqual(['foo', 'bar'])
    const unfinished = '---\npublish: false\n# Heading'
    expect(mdBrief(unfinished)).toEqual([
      '',
      unfinished,
      { author: '', date: '', tag_li: [], publish: true }
    ])
    for (const body of ['Intro\n# Heading', '## Section', '#  \nBody', '']) {
      expect(mdBrief(body).slice(0, 2)).toEqual(['', body])
    }
    expect(mdBrief('  # Title').slice(0, 2)).toEqual(['Title', ''])
  })

  test('streams chunks deterministically and extracts brief cleanly', () => {
    const sample = '# Hello Title\n\nBody **bold** `code`\n\n- A\n- B\n'
    const [brief, body] = mdBrief(sample)
    expect(brief).toBe('Hello Title')
    expect(body.startsWith('Body **bold**')).toBe(true)

    const full_html = toHtml(sample).html
    let [state, push] = streamParse()
    const append = push
    for (let i = 0; i < sample.length; i += 3) {
      ;[state, push] = push(sample.slice(i, i + 3))
    }
    expect(push).toBe(append)
    expect(state).toEqual(parse(sample))
    expect(blocksToHtml(state).html).toBe(full_html)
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
      res = toHtml(
        md,
        mdOptions()
          .setPrefix(
            'https://atomgit.com/anydb/webc/blob/main/i18n/zh/',
            'https://atomgit.com/anydb/webc/raw/main/i18n/zh/'
          )
          .setHrefResolve((raw, is_img) =>
            !is_img && raw === './styl.md' ? '/zh/doc/styl.html' : ''
          )
      )

    expect(res.html).toContain('<a href="/zh/doc/styl.html">Styl</a>')
    expect(res.html).not.toContain('href="/zh/doc/styl.html" target="_blank"')
    expect(res.html).toContain(
      '<a href="https://atomgit.com/anydb/webc/blob/main/skill/js.md" target="_blank" rel="noopener noreferrer">Skill</a>'
    )
    expect(res.html).toContain('<a href="mailto:a@b.com">Mail</a>')
    expect(res.html).toContain(
      '<img src="https://atomgit.com/anydb/webc/raw/main/i18n/zh/demo.png" alt="Pic">'
    )
    expect(resolveHref('#sec', 'https://example.com/')).toBe('#sec')
  })

  test('renders multi-line safe picture HTML block and sanitizes srcset candidates', () => {
    const md = [
        '<p align="center">',
        '  <a href="https://anydb.run">',
        '    <picture>',
        '      <source media="(min-width: 900px)" srcset="https://example.com/w.svg" />',
        '      <img src="https://example.com/m.svg" width="100%" alt="AnyDB" />',
        '    </picture>',
        '  </a>',
        '</p>',
        '',
        '# AnyDB',
        '',
        'Intro text.'
      ].join('\n'),
      res = toHtml(md)

    expect(res.title).toBe('AnyDB')
    expect(res.html).toContain('<picture>')
    expect(res.html).toContain(
      '<source media="(min-width: 900px)" srcset="https://example.com/w.svg">'
    )
    expect(res.html).toContain(
      '<img src="https://example.com/m.svg" width="100%" alt="AnyDB">'
    )
    expect(res.html).not.toContain('MdCode')

    const bad = toHtml(
      [
        '<picture>',
        '  <source srcset="javascript:alert(1), https://ok.example/a.png 2x" />',
        '  <img src="https://ok.example/a.png" alt="ok" />',
        '</picture>'
      ].join('\n')
    )
    expect(bad.html).not.toContain('javascript:')
    expect(bad.html).toContain('srcset="https://ok.example/a.png 2x"')
  })
})
