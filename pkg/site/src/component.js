import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { isDir } from '@webc.site/compile/fs.js'
import { compScan, dirSubList } from '@webc.site/compile/scan.js'
import { depGraph, depWalk } from '@webc.site/compile/source.js'
import { frontParse } from '../../../ui/markdown/front.js'
import { siteImports } from './resolve.js'

export const sourceRead = (abs_file) => {
    const content = readFileSync(abs_file, 'utf8'),
      { meta } = frontParse(content)
    return { abs_file, content, meta }
  },
  componentGuide = (dir, from) => {
    const file = join(dir, 'i18n', from, 'README.md')
    if (existsSync(file)) return sourceRead(file)
  },
  // Classify each directory once, including helpers and external symlinks.
  publication = (conf, demo = false, root_li = [conf.ui_root], files) => {
    const { ui_root, ext_root, webc_ui_root, site_dir, from, mode } = conf,
      views = site_dir ? conf.route_li.map((rule) => rule.view) : [],
      docs = new Map(),
      draft = new Map(),
      isDraft = (dir) => {
        if (!draft.has(dir)) {
          const source = componentGuide(dir, from)
          if (source?.meta.publish && dirname(dir) === ui_root)
            docs.set(source.abs_file, source)
          draft.set(dir, source?.meta.publish === false)
        }
        return draft.get(dir)
      },
      names = new Map(),
      dirs = []
    if (conf.not_found_view) views.push(conf.not_found_view)
    const [scan, dependencies] = depGraph(
        [ui_root, ext_root],
        webc_ui_root,
        site_dir && siteImports(site_dir, webc_ui_root, views, from, mode),
        files
      ),
      edges = (dir) =>
        dir === site_dir
          ? dependencies(dir, false, [...conf.style_li, ...conf.public_li])
          : dependencies(dir, demo && root_li.includes(dirname(dir))),
      check = (dir, chain) => {
        if (dir === site_dir) return
        if (!isDir(dir)) throw Error('Missing component: ' + chain.join(' -> '))
        if (isDraft(dir))
          throw Error(
            'Published component depends on draft: ' + chain.join(' -> ')
          )
      }
    for (const root of root_li) {
      const published = new Set()
      for (const name of dirSubList(root, true)) {
        const dir = join(root, name)
        if (name.startsWith('_') || isDraft(dir)) continue
        dirs.push(dir)
        published.add(name)
      }
      names.set(root, published)
    }
    if (site_dir) dirs.push(site_dir)
    const selected = depWalk(dirs, edges, check)
    return [names, docs, selected, scan]
  },
  siteComponents = (conf) => {
    const { ui_root, mode, use_ui } = conf
    if (!mode) {
      const comp_li = use_ui ? compScan(ui_root) : [],
        docs = new Map()
      for (const { dir } of comp_li) {
        const source = componentGuide(dir, conf.from)
        if (source) docs.set(source.abs_file, source)
      }
      return [comp_li, docs, []]
    }
    const [names, docs, dirs, scan] = publication(
      conf,
      use_ui,
      use_ui ? [ui_root] : []
    )
    return [
      use_ui ? compScan(ui_root, names.get(ui_root), scan) : [],
      docs,
      dirs
    ]
  }
