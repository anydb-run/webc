import { basename, join, resolve } from 'node:path'
import { depGraph, depWalk } from '@webc.site/compile/source.js'
import { isDir } from '@webc.site/compile/fs.js'
import { walkFiles } from '@webc.site/compile/scan.js'
import { siteImports } from '@webc.site/site/resolve.js'
import { ERR_COMP_NOT_FOUND } from '../const.js'

export const depClosure = (root, name_li) => {
    const [, dependencies] = depGraph([root], root),
      dirs = name_li.map((name) => {
        if (!name || name === '.' || name === '..' || /[/\\]/.test(name))
          throw [ERR_COMP_NOT_FOUND, 'component not found: ' + name]
        return join(root, name)
      })
    return depWalk(dirs, dependencies, (dir, chain) => {
      if (!isDir(dir))
        throw [ERR_COMP_NOT_FOUND, 'component not found: ' + chain.join(' -> ')]
    }).map((dir) => basename(dir))
  },
  projectDeps = (cwd, target, site_rel, [views, , from, style_li]) => {
    const site_dir = resolve(cwd, site_rel),
      [, dependencies] = depGraph(
        [target],
        target,
        siteImports(site_dir, target, views, from)
      ),
      entries = [...style_li, ...walkFiles(join(cwd, 'public'))],
      deps = new Set(dependencies(site_dir, false, entries).keys()).union(
        dependencies(join(cwd, 'ui'), true)
      )
    return Array.from(deps, (dir) => basename(dir))
  }
