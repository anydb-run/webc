import { describe, expect, test } from 'bun:test'
import { mkdirSync, mkdtempDisposableSync, symlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import write from '@3-/write'
import { domCompile } from '../pkg/pugc/src/dom.js'
import { ssrCompile } from '../pkg/pugc/src/ssr.js'

const compiled = async (dir, code) => {
  const scope = join(dir, 'node_modules/@webc.site'),
    entry = join(dir, 'compiled.js')
  mkdirSync(scope, { recursive: true })
  symlinkSync(
    join(import.meta.dirname, '../pkg/pugc'),
    join(scope, 'pugc'),
    'dir'
  )
  write(entry, code)
  return (await import(entry)).default
}

// Minimal browser-like DOM mock with <template> HTML parser for compiled DOM patch tests
const templateDomMake = () => {
  const nodeMake = (nodeType, tag = '') => {
      const node = {
        nodeType,
        tagName: tag.toUpperCase(),
        className: '',
        data: '',
        attr_map: new Map(),
        children: [],
        parentNode: null,
        get childNodes() {
          return node.children
        },
        get firstChild() {
          return node.children[0] || null
        },
        get nextSibling() {
          if (!node.parentNode) return null
          const li = node.parentNode.children,
            i = li.indexOf(node)
          return i >= 0 ? li[i + 1] || null : null
        },
        get textContent() {
          if (node.nodeType === 3) return node.data
          return node.children.map((c) => c.textContent).join('')
        },
        set textContent(v) {
          if (node.nodeType === 3) {
            node.data = String(v ?? '')
            return
          }
          node.children.length = 0
          if (v !== '' && v != null) {
            const t = nodeMake(3)
            t.data = String(v)
            t.parentNode = node
            node.children.push(t)
          }
        },
        get innerHTML() {
          return node._raw_html ?? node.textContent
        },
        set innerHTML(v) {
          node._raw_html = String(v ?? '')
        },
        setAttribute: (k, v) => {
          if (k === 'class') node.className = String(v)
          node.attr_map.set(k, String(v))
        },
        removeAttribute: (k) => {
          if (k === 'class') node.className = ''
          node.attr_map.delete(k)
        },
        getAttribute: (k) =>
          k === 'class' ? node.className : (node.attr_map.get(k) ?? null),
        appendChild: (child) => {
          if (child.nodeType === 11) {
            for (const c of [...child.children]) node.appendChild(c)
            return child
          }
          if (child.parentNode) child.remove()
          child.parentNode = node
          node.children.push(child)
          return child
        },
        append: (...item_li) => {
          for (const it of item_li) node.appendChild(it)
        },
        before: (...item_li) => {
          const parent = node.parentNode
          if (!parent) return
          for (const it of item_li) {
            if (it.nodeType === 11) {
              node.before(...[...it.children])
              continue
            }
            if (it.parentNode) it.remove()
            const idx = parent.children.indexOf(node)
            it.parentNode = parent
            parent.children.splice(idx, 0, it)
          }
        },
        remove: () => {
          const parent = node.parentNode
          if (!parent) return
          const idx = parent.children.indexOf(node)
          if (idx >= 0) parent.children.splice(idx, 1)
          node.parentNode = null
        },
        cloneNode: (deep) => {
          const cp = nodeMake(node.nodeType, node.tagName)
          cp.className = node.className
          cp.data = node.data
          cp.attr_map = new Map(node.attr_map)
          if (deep) {
            for (const c of node.children) cp.appendChild(c.cloneNode(true))
          }
          return cp
        }
      }
      return node
    },
    htmlParse = (html) => {
      const frag = nodeMake(11),
        stack_li = [frag],
        void_set = new Set(['meta', 'link', 'br', 'hr', 'img', 'input'])
      let i = 0
      while (i < html.length) {
        if (html.startsWith('<!--', i)) {
          const end = html.indexOf('-->', i + 4),
            cmt = nodeMake(8)
          cmt.data = html.slice(i + 4, end)
          stack_li[stack_li.length - 1].appendChild(cmt)
          i = end + 3
        } else if (html.startsWith('</', i)) {
          const end = html.indexOf('>', i + 2)
          stack_li.pop()
          i = end + 1
        } else if (html[i] === '<') {
          const end = html.indexOf('>', i + 1),
            inside = html.slice(i + 1, end).trim(),
            sp = inside.search(/\s/),
            tag = (sp === -1 ? inside : inside.slice(0, sp)).toLowerCase(),
            el = nodeMake(1, tag)
          if (sp !== -1) {
            const attr_str = inside.slice(sp + 1),
              re = /([a-zA-Z0-9_-]+)(?:="([^"]*)")?/g
            let hit
            while ((hit = re.exec(attr_str))) {
              el.setAttribute(hit[1], hit[2] ?? '')
            }
          }
          stack_li[stack_li.length - 1].appendChild(el)
          if (!void_set.has(tag)) stack_li.push(el)
          i = end + 1
        } else {
          const next_lt = html.indexOf('<', i),
            end = next_lt === -1 ? html.length : next_lt,
            txt = nodeMake(3)
          txt.data = html.slice(i, end)
          stack_li[stack_li.length - 1].appendChild(txt)
          i = end
        }
      }
      return frag
    }

  return {
    createElement: (tag) => {
      if (tag === 'template') {
        let html = ''
        const tpl = {
          content: nodeMake(11),
          get innerHTML() {
            return html
          },
          set innerHTML(v) {
            html = String(v ?? '')
            tpl.content = htmlParse(html)
          }
        }
        return tpl
      }
      return nodeMake(1, tag)
    },
    rootMake: () => nodeMake(1, 'main')
  }
}

describe('@webc.site/pugc isomorphic compiler (SSR + compiled DOM patch)', () => {
  const tpl_src = [
    '- const [title, show, body, list, active] = p',
    'section.Wrap',
    '  h1= title',
    '  if show',
    '    p.Note= show',
    '  ul.List',
    '    each d in list',
    '      li(key=d[0] class=(d[0] === active ? "Item A" : "Item"))= d[1]',
    '  article.Md!= body'
  ].join('\n')

  test('combines nested classes and preserves mixed attribute order and escaping', () => {
    const render = ssrCompile(
      'button.Base(title=p[0] disabled checked=false data-v="a&b" class=p[1] hidden=p[2])'
    )
    expect(render(['"<', ['A', [null, ' B ']], true])).toBe(
      '<button class="Base A B" title="&quot;&lt;" disabled data-v="a&amp;b" hidden></button>'
    )
    expect(render([null, false, false])).toBe(
      '<button class="Base" disabled data-v="a&amp;b"></button>'
    )
  })

  test('ssrCompile renders clean HTML without comment anchors or key attrs and escapes text', () => {
    const render = ssrCompile(tpl_src),
      html = render([
        'Hello <XSS>',
        'Note',
        '<p>safe</p>',
        [
          ['a', 'Alpha'],
          ['b', 'Beta']
        ],
        'b'
      ])

    expect(html).toBe(
      '<section class="Wrap"><h1>Hello &lt;XSS&gt;</h1><p class="Note">Note</p>' +
        '<ul class="List"><li class="Item">Alpha</li><li class="Item A">Beta</li></ul>' +
        '<article class="Md"><p>safe</p></article></section>'
    )
  })

  test('compiled ESM patches in place and reuses keyed nodes', async () => {
    using dir = mkdtempDisposableSync(join(tmpdir(), 'webc-dom-'))
    const factory = await compiled(dir.path, domCompile(tpl_src)),
      prev_doc = globalThis.document,
      mock_doc = templateDomMake()
    globalThis.document = mock_doc
    try {
      const host = mock_doc.rootMake(),
        [frag, node_li, patch, unmount] = factory([
          'Title 1',
          'Sub 1',
          '<p>v1</p>',
          [
            ['a', 'Alpha'],
            ['b', 'Beta']
          ],
          'a'
        ])

      host.append(frag)
      const sec = node_li[0],
        h1 = sec.children[0],
        ul = sec.children.find((c) => c.tagName === 'UL'),
        md = sec.children.find((c) => c.tagName === 'ARTICLE'),
        li_a = ul.children[0],
        li_b = ul.children[1]

      expect(h1.textContent).toBe('Title 1')
      expect(sec.children.some((c) => c.className === 'Note')).toBe(true)
      expect(md.innerHTML).toBe('<p>v1</p>')
      expect(li_a.className).toBe('Item A')
      expect(li_b.className).toBe('Item')

      patch([
        'Title 2',
        '',
        '<p>v2</p>',
        [
          ['b', 'Beta'],
          ['c', 'Gamma'],
          ['a', 'Alpha!']
        ],
        'b'
      ])

      expect(h1.textContent).toBe('Title 2')
      expect(sec.children.some((c) => c.className === 'Note')).toBe(false)
      expect(md.innerHTML).toBe('<p>v2</p>')

      const item_li = ul.children.filter((c) => c.tagName === 'LI')
      expect(item_li.length).toBe(3)
      expect(item_li[0]).toBe(li_b)
      expect(item_li[0].className).toBe('Item A')
      expect(item_li[1].textContent).toBe('Gamma')
      expect(item_li[2]).toBe(li_a)
      expect(item_li[2].className).toBe('Item')
      expect(item_li[2].textContent).toBe('Alpha!')

      unmount()
      expect(host.children.length).toBe(0)
    } finally {
      globalThis.document = prev_doc
    }
  })

  test('ssrCompile and domCompile render included Pug partials', async () => {
    using dir_tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-pugc-inc-'))
    const tmp = dir_tmp.path
    write(join(tmp, '_sub.pug'), 'if show\n  span.Sub= show\n')
    const src =
        '- const [title, show] = p\ndiv.Box\n  h1= title\n  include _sub.pug\n',
      entry = join(tmp, 'main.pug'),
      html = ssrCompile(src, entry, tmp)(['Doc', 'OK']),
      factory = await compiled(tmp, domCompile(src, entry, tmp)),
      prev_doc = globalThis.document

    expect(html).toBe(
      '<div class="Box"><h1>Doc</h1><span class="Sub">OK</span></div>'
    )
    globalThis.document = templateDomMake()
    try {
      const [, [box], patch] = factory(['Doc', 'OK'])
      expect(box.children[1].textContent).toBe('OK')
      patch(['Doc', ''])
      expect(box.textContent).toBe('Doc')
    } finally {
      globalThis.document = prev_doc
    }
  })

  test('pug_dirs preserves subdirs, does not hijack outside dirs, and reports deps', () => {
    using dir_tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-pugc-dirs-'))
    const tmp = dir_tmp.path,
      local_dir = join(tmp, 'local'),
      builtin_dir = join(tmp, 'builtin'),
      ext_dir = join(tmp, 'ext'),
      pug_dirs = [local_dir, builtin_dir]

    // Built-in doc includes _toc.pug; local override absent -> falls back and records missing candidate
    write(join(builtin_dir, '_toc.pug'), 'span.Toc Builtin\n')
    const dep_li = [],
      miss_li = [],
      doc_src = 'div\n  include _toc.pug\n',
      doc_file = join(builtin_dir, 'doc.pug')
    domCompile(
      doc_src,
      doc_file,
      builtin_dir,
      undefined,
      undefined,
      pug_dirs,
      (p) => dep_li.push(p),
      (p) => miss_li.push(p)
    )
    expect(miss_li).toContain(join(local_dir, '_toc.pug'))
    expect(dep_li).toContain(join(builtin_dir, '_toc.pug'))

    // Subdirectory inside pug_dirs resolves its own sibling partial, not root partial
    write(join(local_dir, 'part.pug'), 'span Root\n')
    write(join(local_dir, 'sub/part.pug'), 'span Sub\n')
    const sub_html = ssrCompile(
      'div\n  include part.pug\n',
      join(local_dir, 'sub/page.pug'),
      local_dir,
      undefined,
      pug_dirs
    )()
    expect(sub_html).toBe('<div><span>Sub</span></div>')

    // Template outside pug_dirs resolves its own sibling first instead of local_dir/part.pug
    write(join(ext_dir, 'part.pug'), 'span Ext\n')
    const ext_html = ssrCompile(
      'div\n  include part.pug\n',
      join(ext_dir, 'widget.pug'),
      ext_dir,
      undefined,
      pug_dirs
    )()
    expect(ext_html).toBe('<div><span>Ext</span></div>')
  })

  test('each with root if/else preserves exact forward order across mount, update, and unmount', async () => {
    using dir = mkdtempDisposableSync(join(tmpdir(), 'pugc-each-if-'))
    const dom = templateDomMake()
    globalThis.document = dom
    try {
      const code = domCompile(
          [
            '- const items = p || []',
            'nav.MenuList',
            '  each d in items',
            '    if d[0]',
            '      a.MenuItem(key=d[0])= d[1]',
            '    else',
            '      div.MenuGroup(key=d[1])= d[1]',
            ''
          ].join('\n'),
          join(dir.path, 'side.pug')
        ),
        render = await compiled(dir.path, code),
        [frag, , patch, un] = render(
          [
            ['doc', 'AnyDB'],
            ['doc/arch', 'Arch'],
            ['', 'Deploy'],
            ['doc/deploy/dev', 'Dev'],
            ['doc/config', 'Config']
          ],
          null,
          null,
          null
        ),
        nav = frag.children[0],
        labels = () =>
          nav.children
            .filter((n) => n.nodeType === 1)
            .map((n) => [n.tagName, n.textContent])

      expect(labels()).toEqual([
        ['A', 'AnyDB'],
        ['A', 'Arch'],
        ['DIV', 'Deploy'],
        ['A', 'Dev'],
        ['A', 'Config']
      ])

      // Reorder and toggle branch types
      patch(
        [
          ['doc', 'AnyDB'],
          ['', 'Guide'],
          ['doc/config', 'Config'],
          ['doc/arch', 'Arch']
        ],
        null,
        null,
        null
      )
      expect(labels()).toEqual([
        ['A', 'AnyDB'],
        ['DIV', 'Guide'],
        ['A', 'Config'],
        ['A', 'Arch']
      ])

      un()
      expect(nav.parentNode).toBeNull()
    } finally {
      delete globalThis.document
    }
  })
})
