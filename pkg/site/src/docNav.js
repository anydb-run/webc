import { existsSync } from 'node:fs'
import { basename, relative, resolve } from 'node:path'
import { posNorm } from '@webc.site/compile/fs.js'
import ntRead from '@webc.site/compile/ntRead.js'
import { isArr, isObj, isStr } from '@webc.site/compile/type.js'
import { sourceRoot } from './routeSource.js'
import { frontParse } from '../../../ui/markdown/front.js'

const normSeg = (raw) =>
    posNorm(String(raw || ''))
      .replace(/^\/+|\/+$/g, '')
      .replace(/\.md$/i, ''),
  joinRel = (prefix, seg) => {
    const clean = normSeg(seg)
    if (!clean) return prefix
    return prefix ? prefix + '/' + clean : clean
  },
  orderFlatten = (node, prefix, out_li, seen) => {
    if (isStr(node)) {
      const rel = joinRel(prefix, node)
      if (!rel) return
      const out =
        rel === 'README'
          ? 'doc'
          : rel.endsWith('/README')
            ? 'doc/' + rel.slice(0, -7)
            : 'doc/' + rel
      if (!seen.has(out)) {
        seen.add(out)
        out_li.push(out)
      }
      return
    }
    if (isArr(node)) {
      for (const item of node) orderFlatten(item, prefix, out_li, seen)
      return
    }
    if (isObj(node)) {
      for (const [key, val] of Object.entries(node)) {
        if (val === null || val === undefined || val === '')
          orderFlatten(key, prefix, out_li, seen)
        else orderFlatten(val, joinRel(prefix, key), out_li, seen)
      }
    }
  }

// Extract the trimmed text of the first ATX H1 heading after frontmatter
export const h1TitleOf = (raw) => {
    const { body } = frontParse(raw || ''),
      match = body.match(/^#[ \t]+(.+)$/m)
    return match ? match[1].trim() : ''
  },
  // Identify directory group label files: name.md containing only an H1 heading
  isNameDoc = (abs_file, raw) => {
    if (basename(abs_file) !== 'name.md') return false
    const { body } = frontParse(raw || ''),
      match = body.match(/^#[ \t]+.+$/m)
    if (!match) return false
    const rest =
      body.slice(0, match.index) + body.slice(match.index + match[0].length)
    return !rest.trim()
  },
  // Load required canonical doc sidebar ordering from <doc_root>/index.nt
  docOrderLoad = (conf) => {
    const rule = conf.route_li.find(
      (r) => r.out.startsWith('doc/') && r.src.includes('{lang}')
    )
    if (!rule) return []
    const root = sourceRoot(conf.site_dir, rule.src),
      index_file = resolve(root, 'index.nt'),
      rel_index = posNorm(relative(conf.cwd, index_file))
    if (!existsSync(index_file))
      throw new Error('Missing doc index: ' + rel_index)
    const raw = ntRead(index_file),
      out_li = []
    orderFlatten(raw, '', out_li, new Set())
    if (!out_li.length) throw new Error('Empty doc index: ' + rel_index)
    return out_li
  },
  // Build sidebar tuples for SIDE_DOC ordered by doc_order
  docSideBuild = async (doc_li, doc_groups, doc_order, lang, mdParsed) => {
    const avail_li = doc_li.filter(
        (page) => page.source.text(lang) !== undefined
      ),
      rank = new Map(doc_order.map((out, idx) => [out, idx])),
      orderOf = (out) =>
        rank.get(out) ?? (out === 'doc' ? -1 : doc_order.length)
    avail_li.sort((a, b) => {
      const ra = orderOf(a.out),
        rb = orderOf(b.out)
      return ra !== rb ? ra - rb : a.out.localeCompare(b.out)
    })

    const row_li = await Promise.all(
        avail_li.map(async (page) => {
          const { title } = await mdParsed(page)
          return [
            page,
            title || (page.out === 'doc' ? 'doc' : page.out.slice(4))
          ]
        })
      ),
      emitted = new Set(),
      side = []
    for (const [page, title] of row_li) {
      if (page.out === 'doc') {
        side.push(page.draft ? [page.out, title, 1] : [page.out, title])
        continue
      }
      const part_li = page.out.slice(4).split('/'),
        depth = part_li.length - 1
      for (let d = 0; d < depth; ++d) {
        const dir_out = 'doc/' + part_li.slice(0, d + 1).join('/')
        if (emitted.has(dir_out)) continue
        emitted.add(dir_out)
        const group = doc_groups.get(dir_out),
          group_raw = group?.source.text(lang) || group?.source.content || '',
          group_title = h1TitleOf(group_raw) || basename(dir_out)
        side.push(['', group_title, 0, d])
      }
      if (depth === 0)
        side.push(page.draft ? [page.out, title, 1] : [page.out, title])
      else side.push([page.out, title, page.draft ? 1 : 0, depth])
    }
    return side
  }
