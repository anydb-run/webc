import { afterEach, describe, expect, test } from 'bun:test'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import mermaid, {
  isFlowchart,
  layoutGraph,
  parseFlow
} from '../ui/mermaid/_.js'
import rankScope from '../ui/mermaid/rank.js'
import { mdHydrate } from '../ui/Md/hydrate.js'
import { mdRender } from '../ui/Md/_.js'
import enhance from '../ui/Md/enhance.js'
import preload from '../ui/preload/_.js'
import { $find as findByClass } from '../ui/dom/_.js'
import { makeDomShim } from './helper/dom.js'
import waitFor from './helper/waitFor.js'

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

  test('keeps compact operators separate from node IDs and classes', () => {
    const { node_li, edge_li } = parseFlow(`graph TD
      api-.v2.a:::hot--key-->|GET|B-.->C
      C--\tPUT -->D & E---F
    `)
    expect(node_li.map((n) => n.id)).toEqual([
      'api-.v2.a',
      'B',
      'C',
      'D',
      'E',
      'F'
    ])
    expect(node_li[0].cls_li).toEqual(['hot--key'])
    expect(edge_li.map(([a, b, , , , label]) => [a, b, label])).toEqual([
      ['api-.v2.a', 'B', 'GET'],
      ['B', 'C', ''],
      ['C', 'D', 'PUT'],
      ['C', 'E', 'PUT'],
      ['D', 'F', ''],
      ['E', 'F', '']
    ])
  })

  test('preserves quoted newlines and ignores edge metadata when building nodes', () => {
    const { node_li, edge_li } = layoutGraph(
      parseFlow(`%% a comment
      flowchart LR; A["a;%%
b"] e1@--> B %% ignored; C
      e1@{ curve: linear }
    `)
    )
    expect(node_li.map((node) => node.line_li)).toEqual([['a;%%', 'b'], ['B']])
    expect(edge_li).toHaveLength(1)
    expect(parseFlow('graph unknown\nA-->B')).toBeNull()
  })

  test('routes self loops outside their node and retains parallel edges', () => {
    for (const dir of ['LR', 'RL', 'BT', 'TD']) {
      const { node_li, edge_li, w, h } = layoutGraph(
          parseFlow('graph ' + dir + '; A-->|retry|A; A-->B; A-->B')
        ),
        [a] = node_li,
        [loop] = edge_li
      expect(edge_li).toHaveLength(3)
      expect(loop.d).toContain('Q')
      expect(loop.mx < w && loop.my < h).toBe(true)
      expect(
        loop.mx - loop.label_m[0] / 2 > a.x + a.w ||
          loop.my - loop.label_m[1] / 2 > a.y + a.h
      ).toBe(true)
      expect(edge_li[1].d).not.toBe(edge_li[2].d)
    }
  })

  test('keeps an explicit group direction even when the only link is a self loop', () => {
    const {
      node_li: [a, b]
    } = layoutGraph(
      parseFlow('graph TD; subgraph api; direction LR; A-->A; B; end')
    )
    expect(a.x + a.w).toBeLessThan(b.x)
    expect(a.y).toBe(b.y)
  })

  test('reads named shapes, quoted punctuation and text-only fallbacks', () => {
    const src = `graph LR
      subgraph "API"
        A@{
          shape: "cyl",
          label: "DB, v2: {hot}"
        } --> B@{shape: diamond, label: "OK?"}
      end
      B --> C@{shape: doc, label: "Spec"}
    `,
      { node_li, edge_li, group_li } = parseFlow(src)
    expect(group_li[0].label).toBe('API')
    expect(edge_li).toHaveLength(2)
    expect(node_li.map((n) => n.shape)).toEqual(
      parseFlow('graph LR; A[(DB)]-->B{OK}-->C').node_li.map((n) => n.shape)
    )
    const svg = mermaid(src)
    expect(svg).toContain('DB, v2: {hot}')
    expect(svg).toContain('Spec')
  })

  test('ranks long chains iteratively and ignores the closing back edge', () => {
    const count = 12000,
      edge_li = Array.from({ length: count }, (_, idx) => ({
        a: { idx },
        b: { idx: (idx + 1) % count }
      })),
      layer_li = rankScope(count, edge_li)
    expect(layer_li).toHaveLength(count)
    expect(layer_li[0]).toEqual([0])
    expect(layer_li.at(-1)).toEqual([count - 1])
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

  test('keeps connector masks local to each diagram on a shared page', () => {
    const maskId = (src) => {
      const svg = mermaid(src),
        id = svg.match(/<mask id="([^"]+)"/)?.[1]
      expect(id).toBeTruthy()
      expect(svg).toContain('mask="url(#' + id + ')"')
      return id
    }
    expect(maskId('flowchart LR; A ---|read| B')).not.toBe(
      maskId('flowchart TD; A ==>|write| B')
    )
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

  test('multiple diagrams have independent loading, cancellation and source fallback', async () => {
    const dom = makeDomShim(),
      article = dom.createElement('article'),
      src_li = [
        'flowchart LR\nA[输入] -->|读| B[输出]',
        'graph TD\nA[开始] -->|写| B[结束]',
        'pie\n  "A" : 1'
      ],
      markdown = src_li
        .map((src) => '```mermaid\n' + src + '\n```')
        .join('\n\n'),
      pre_li = src_li.map((src, idx) => {
        const pre = dom.createElement('pre'),
          code = dom.createElement('code')
        pre.className = 'MdCode'
        const target = idx ? code : pre
        target.setAttribute('data-lang', idx ? 'Mermaid' : 'mermaid')
        code.textContent = src
        pre.append(code)
        pre.querySelector = () => code
        return pre
      })
    globalThis.document = dom
    article.className = 'Md'
    article.append(...pre_li)
    article.querySelectorAll = (sel) => (sel === 'pre.MdCode' ? pre_li : [])
    const first = mdHydrate(article),
      dropClient = mdRender(dom.body, markdown)
    expect(findByClass(dom.body, 'LoadBox')).toHaveLength(3)
    expect(findByClass(article, 'LoadBox')).toHaveLength(3)
    expect(pre_li.every((pre) => pre.hidden)).toBe(true)
    expect(
      pre_li.every((pre) => pre.parentNode.getAttribute('aria-busy') === 'true')
    ).toBe(true)
    first()
    expect(
      pre_li.every((pre) => !pre.hidden && pre.parentNode === article)
    ).toBe(true)
    const drop = mdHydrate(article),
      duplicate = mdHydrate(article)
    duplicate()
    expect(findByClass(article, 'Load')).toHaveLength(3)
    await waitFor(
      () => findByClass(article, 'MdMermaidSvg').length === 2,
      'both SVGs'
    )
    for (const host of [article, dom.body]) {
      const [a, b] = findByClass(host, 'MdMermaidSvg')
      expect(a.innerHTML).toContain('输入')
      expect(b.innerHTML).toContain('开始')
      expect(findByClass(host, 'Load')).toHaveLength(0)
      expect(
        findByClass(host, 'MdCode').map((pre) => Boolean(pre.hidden))
      ).toEqual([true, true, false])
    }
    dropClient()
    expect(dom.body.children).toHaveLength(0)
    expect(
      pre_li.every((pre) => !pre.parentNode.hasAttribute('aria-busy'))
    ).toBe(true)
    drop()
    const cached = mdHydrate(article)
    expect(findByClass(article, 'Load')).toHaveLength(0)
    expect(findByClass(article, 'MdMermaidSvg')).toHaveLength(2)
    cached()
    expect(article.children).toEqual(pre_li)
    expect(pre_li.every((pre) => !pre.hidden)).toBe(true)
    const dropCached = mdRender(dom.body, markdown)
    expect(findByClass(dom.body, 'MdMermaidSvg')).toHaveLength(2)
    dropCached()
    expect(dom.body.children).toHaveLength(0)
  })

  test('a failed shared import restores every source and permits a new attempt', async () => {
    const dom = makeDomShim(),
      host_li = [dom.body, dom.createElement('div')],
      mounted = []
    globalThis.document = dom
    let attempts = 0
    const resource = preload(async () => {
        if (++attempts === 1) throw Error('offline')
        return 'ready'
      }),
      mount = (host) => {
        const pre = dom.createElement('pre')
        host.append(pre)
        return enhance(
          host,
          resource,
          (mod) => {
            mounted.push(mod)
          },
          pre
        )
      },
      drop_li = host_li.map(mount)
    await waitFor(
      () => host_li.every((host) => !host.hasAttribute('aria-busy')),
      'failed import'
    )
    expect(attempts).toBe(1)
    expect(mounted).toEqual([])
    for (const host of host_li) {
      expect(host.children).toHaveLength(1)
      expect(host.children[0].hidden).toBe(false)
    }
    for (const drop of drop_li) drop()
    const drop = mount(dom.body)
    await waitFor(() => mounted.length, 'retry')
    expect(mounted).toEqual(['ready'])
    expect(attempts).toBe(2)
    drop()
  })
})
