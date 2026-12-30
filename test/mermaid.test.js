import { afterEach, describe, expect, test } from 'bun:test'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import mermaid, {
  isFlowchart,
  layoutGraph,
  parseFlow
} from '../ui/mermaid/_.js'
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

  test('aligns external titles and keeps top ports clear of multiline headings', () => {
    const parsed = parseFlow(`flowchart TD
      subgraph first["入口"]
        direction LR
        A & B
      end
      subgraph second["数据库与接口层<br>读写"]
        D[("数据")]
      end
      A & B ==> D`),
      layout = layoutGraph(parsed),
      [first, second] = layout.group_li
    expect(first.x).toBeCloseTo(second.x)
    expect(first.w).toBeCloseTo(second.w)
    for (const { x, y, title } of layout.group_li) {
      expect(title.x).toBeCloseTo(x)
      expect(title.y + title.h).toBeLessThan(y)
    }
    for (const { ex } of layout.edge_li)
      expect(ex).toBeGreaterThan(second.title.x + second.title.w)
    expect(layout.edge_li[0].ex).toBeLessThan(layout.edge_li[1].ex)
    expect(layoutGraph(parsed)).toEqual(layout)
  })

  test('routes labelled skips beyond intermediate ranks in both axes and reverse flows', () => {
    for (const dir of ['TD', 'LR', 'RL', 'BT']) {
      const { node_li, edge_li, w, h } = layoutGraph(
          parseFlow(`flowchart ${dir}
        A --> B[中间层] --> C
        A ==>|跨层读写| C`)
        ),
        middle = node_li[1],
        {
          mx,
          my,
          label_m: [width, height]
        } = edge_li[2]
      if (dir === 'LR' || dir === 'RL')
        expect(my - height / 2).toBeGreaterThan(middle.y + middle.h)
      else expect(mx - width / 2).toBeGreaterThan(middle.x + middle.w)
      expect(mx + width / 2).toBeLessThan(w)
      expect(my + height / 2).toBeLessThan(h)
    }
  })

  test('allocates room for inline labels in the local flow direction', () => {
    const { edge_li, node_li } = layoutGraph(
      parseFlow(`flowchart TD
      subgraph service
        direction RL
        A -- 同步用户元数据 --> B
        B -. 唤醒 .-> C
        C == 写入日志 ==> D
      end`)
    )
    expect(edge_li).toHaveLength(3)
    for (const [i, edge] of edge_li.entries()) {
      const [w] = edge.label_m,
        target = node_li[i + 1]
      expect(edge.mx - w / 2).toBeGreaterThan(target.x + target.w)
      expect(edge.mx + w / 2).toBeLessThan(node_li[i].x)
    }
  })

  test('clears nested headings and aligns uneven sibling groups', () => {
    const { edge_li, group_li } = layoutGraph(
      parseFlow(
        'flowchart TD;subgraph outer[外];subgraph inner[特别长的内部标题];A;end;end;Z --> A'
      )
    )
    for (const { title } of group_li)
      expect(edge_li[0].ex).toBeGreaterThan(title.x + title.w)
    for (const src of [
      'flowchart TD;subgraph a;A;end;subgraph b;B --> C;end',
      'flowchart LR;subgraph a;A;end;subgraph b;B --> C;D --> C;end;A --> B'
    ]) {
      const [a, b] = layoutGraph(parseFlow(src)).group_li
      expect(a.title.y).toBeCloseTo(b.title.y)
    }
  })

  test('turns before a blocking rank inside the source group', () => {
    const { edge_li, node_li } = layoutGraph(
      parseFlow(
        'flowchart TD;subgraph a;A --> B;end;subgraph b;C;end;A -->|直达| C'
      )
    )
    const {
        mx,
        label_m: [width]
      } = edge_li[1],
      blocker = node_li[1]
    expect(mx - width / 2).toBeGreaterThan(blocker.x + blocker.w)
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
