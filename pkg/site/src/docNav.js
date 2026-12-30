import { existsSync, readFileSync } from 'node:fs'
import { basename, resolve } from 'node:path'
import ntLoad from '@i18n.site/nt/load.js'
import { posNorm } from '@webc.site/compile/fs.js'
import { isArr, isObj, isStr } from '@webc.site/compile/type.js'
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
  // Load canonical doc sidebar ordering from <doc_root>/index.nt when present
  docOrderLoad = (conf) => {
    const rule_li = [
      ...conf.route_li.filter(
        (r) => r.out.startsWith('doc/') && r.src.includes('{lang}')
      ),
      ...conf.route_li.filter(
        (r) =>
          !r.out.startsWith('doc/') &&
          r.view === 'doc' &&
          r.src.includes('{lang}')
      )
    ]
    for (const rule of rule_li) {
      const seg_li = posNorm(rule.src).split('/'),
        lang_idx = seg_li.indexOf('{lang}')
      if (lang_idx <= 0) continue
      const index_file = resolve(
        conf.site_dir,
        ...seg_li.slice(0, lang_idx),
        'index.nt'
      )
      if (!existsSync(index_file)) continue
      const raw = ntLoad(readFileSync(index_file, 'utf8')),
        out_li = []
      orderFlatten(raw, '', out_li, new Set())
      return out_li
    }
    return null
  },
  // Build sidebar tuples for SIDE_DOC, keeping flat docs in legacy tuple format
  docSideBuild = async (
    doc_li,
    doc_groups,
    doc_order,
    lang,
    from_lang,
    mdParsed
  ) => {
    const avail_li = doc_li.filter((page) => page.source.text.has(lang))
    if (doc_order?.length) {
      const rank = new Map(doc_order.map((out, idx) => [out, idx]))
      avail_li.sort((a, b) => {
        const ra = rank.get(a.out) ?? doc_order.length,
          rb = rank.get(b.out) ?? doc_order.length
        return ra !== rb ? ra - rb : a.out.localeCompare(b.out)
      })
    }

    const row_li = await Promise.all(
        avail_li.map(async (page) => {
          const { title } = await mdParsed(page)
          return [
            page,
            title || (page.out === 'doc' ? 'doc' : page.out.slice(4))
          ]
        })
      ),
      has_group =
        doc_groups.size > 0 ||
        avail_li.some(
          (page) =>
            page.out.startsWith('doc/') && page.out.slice(4).includes('/')
        )

    if (!has_group)
      return row_li.map(([page, title]) =>
        page.draft ? [page.out, title, 1] : [page.out, title]
      )

    const emitted = new Set(),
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
          group_raw =
            group?.source.text.get(lang) ||
            group?.source.text.get(from_lang) ||
            group?.source.content ||
            '',
          group_title = h1TitleOf(group_raw) || basename(dir_out)
        side.push(['', group_title, 0, d])
      }
      if (depth === 0)
        side.push(page.draft ? [page.out, title, 1] : [page.out, title])
      else side.push([page.out, title, page.draft ? 1 : 0, depth])
    }
    return side
  }
