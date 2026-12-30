import { afterEach, describe, expect, test } from 'bun:test'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import mermaid, { isFlowchart } from '../ui/mermaid/_.js'
import { mdHydrate } from '../ui/Md/hydrate.js'
import { makeDomShim } from './helper/dom.js'
import waitFor from './helper/waitFor.js'

const findByClass = (node, cls, out = []) => {
  if (!node) return out
  const raw = String(node.className || '')
  if (raw && raw.split(' ').includes(cls)) out.push(node)
  for (const child of node.children || []) findByClass(child, cls, out)
  return out
}

afterEach(() => {
  delete globalThis.document
})

describe('ui/mermaid flowchart SVG renderer', () => {
  test('zero regular expressions inside ui/mermaid and ui/scan', () => {
    const dir = join(import.meta.dirname, '../ui/mermaid'),
      file_li = [
        ...readdirSync(dir)
          .filter((name) => name.endsWith('.js'))
          .map((name) => join(dir, name)),
        join(import.meta.dirname, '../ui/scan/_.js')
      ]
    for (const file of file_li) {
      const code = readFileSync(file, 'utf8')
      expect(code, file).not.toContain('new RegExp')
      expect(code, file).not.toMatch(
        /(?:[=(,:!&|?;[\s]|\breturn)\s*\/[^/*\n]+\/[gimsuy]/
      )
    }
  })

  test('isFlowchart detects flowchart/graph headers and skips comments', () => {
    expect(isFlowchart('%% comment\nflowchart TD\nA --> B')).toBe(true)
    expect(isFlowchart('  graph LR\n  A --> B')).toBe(true)
    expect(isFlowchart('pie\n  "A" : 1')).toBe(false)
    expect(isFlowchart('')).toBe(false)
  })

  test('renders shapes, edge variants, chains, and & joins with finite coords', () => {
    const src = `flowchart TD
      A["开始 (HTTP)"] --> B(解析路由)
      B -.->|校验| C{权限?}
      C ==>|通过| D[("对象存储")]
      C -- 拒绝 --> E([错误响应])
      F((节点)) & G[[子流程]] <--> D
      D o--o E
      E x--x A
    `
    const svg = mermaid(src)
    expect(svg).toContain('<svg class="Mmd"')
    expect(svg).not.toContain('NaN')
    expect(svg).not.toContain('undefined')
    expect(svg).toContain('开始 (HTTP)')
    expect(svg).toContain('stroke-dasharray="5 4"')
    expect(svg).toContain('stroke-width="2.1"')
    expect(svg).toContain('对象存储')
    expect(svg).toContain('校验')
    expect(svg).toContain('拒绝')
  })

  test('renders nested subgraphs with inner direction LR and CJK multiline labels', () => {
    const src = `flowchart TD
      subgraph entry["协议与接入层"]
        direction LR
        PG["PostgreSQL 协议<br>5432"]
        S3["S3 对象网关<br>9000"]
      end
      subgraph store["持久化底座"]
        direction LR
        KV["分布式键值引擎<br>两级缓存"]
        OBJ[("纠删码对象存储")]
      end
      PG --> KV
      S3 --> OBJ
    `
    const svg = mermaid(src)
    expect(svg).toContain('class="MmdG"')
    expect(svg).toContain('协议与接入层')
    expect(svg).toContain('PostgreSQL 协议')
    expect(svg).toContain('5432')
    expect(svg).not.toContain('NaN')
    expect(svg).not.toContain('id=')
  })

  test('supports BT and RL directions cleanly', () => {
    for (const dir of ['BT', 'RL']) {
      const svg = mermaid(`flowchart ${dir}\nA[甲] --> B[乙]`)
      expect(svg).toContain('<svg class="Mmd"')
      expect(svg).not.toContain('NaN')
    }
  })

  test('applies safe classDef/class/style rules including rgb() and strips !important', () => {
    const src = `flowchart LR
      classDef hot fill:rgb(239, 246, 255) !important,stroke:#2563eb,color:#1e3a8a,background:url(javascript:alert(1))
      A["<script>x</script>"]:::hot --> B[OK]
      style B stroke:#16a34a,fill:expression(alert(2)),rx:12
    `
    const svg = mermaid(src)
    expect(svg).toContain('fill:rgb(239, 246, 255)')
    expect(svg).toContain('stroke:#2563eb')
    expect(svg).toContain('stroke:#16a34a')
    expect(svg).toContain('rx:12')
    expect(svg).not.toContain('!important')
    expect(svg).not.toContain('<script>')
    expect(svg).toContain('&lt;script&gt;x&lt;/script&gt;')
    expect(svg).not.toContain('javascript:')
    expect(svg).not.toContain('expression(')
    expect(svg).not.toContain('url(')
  })

  test('returns empty string for unsupported diagram types', () => {
    expect(mermaid('pie\n  "A" : 1')).toBe('')
    expect(mermaid('flowchart TD\n')).toBe('')
  })

  test('mdHydrate lazily renders mermaid blocks and restores DOM on unmount', async () => {
    const dom = makeDomShim()
    globalThis.document = dom
    const article = dom.createElement('article')
    article.className = 'Md'

    const mmd_pre = dom.createElement('pre')
    mmd_pre.className = 'MdCode'
    mmd_pre.setAttribute('data-lang', 'mermaid')
    const mmd_code = dom.createElement('code')
    mmd_code.className = 'language-mermaid'
    mmd_code.textContent = 'flowchart LR\nA[输入] --> B[输出]'
    mmd_pre.appendChild(mmd_code)

    article.appendChild(mmd_pre)
    article.querySelectorAll = (sel) =>
      String(sel).includes('pre.MdCode') ? [mmd_pre] : []
    mmd_pre.querySelector = () => mmd_code

    const unmount = mdHydrate(article)
    await waitFor(
      () => findByClass(article, 'MdMermaidSvg')[0],
      'mermaid svg mount'
    )

    const mmd_wrap = findByClass(article, 'MdMermaid')[0],
      stage = findByClass(article, 'MdMermaidSvg')[0]
    expect(mmd_wrap).toBeTruthy()
    expect(stage.innerHTML).toContain('<svg class="Mmd"')
    expect(mmd_pre.hidden).toBe(true)
    expect(findByClass(mmd_wrap, 'MdCodeWrap')).toHaveLength(0)

    unmount()
    expect(mmd_pre.hidden).toBe(false)
    expect(mmd_pre.parentNode).toBe(article)
    expect(findByClass(article, 'MdMermaid')).toHaveLength(0)
    expect(findByClass(article, 'MdMermaidSvg')).toHaveLength(0)
  })
})
