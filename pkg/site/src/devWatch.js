import { watch } from 'node:fs'
import { basename, join, resolve } from 'node:path'
import { isDir, isPathIn, posNorm, realDir } from '@webc.site/compile/fs.js'
import { GEN_DIR_NAME } from './const.js'
import { sourceRoot } from './routeSource.js'

const IGNORED = /*#__PURE__*/ new Set(['.cache', 'node_modules', GEN_DIR_NAME]),
  // Resolve aliases once. One recursive subscription covers nested roots.
  rootsOf = ({ site_dir, ui_root, ext_root, route_li }) => {
    const ui_li = [ui_root, ext_root].map(realDir),
      candidates = new Set([realDir(site_dir), ...ui_li]),
      dirs = []
    for (const { src } of route_li)
      if (src) candidates.add(realDir(sourceRoot(site_dir, src)))
    for (const dir of [...candidates].sort((a, b) => a.length - b.length))
      if (isDir(dir) && !dirs.some((parent) => isPathIn(parent, dir)))
        dirs.push(dir)
    return [dirs, ui_li]
  },
  closeAll = (watchers) => {
    for (const watcher of watchers.values()) watcher.close()
    watchers.clear()
  }

// Stage new listeners before dropping old ones. Failed reloads keep the live set.
export default (schedule, subscribe = watch) => {
  const active = new Map()
  let ui_li, conf_file
  const listen = (dir) => {
      const watcher = subscribe(dir, { recursive: true }, (_, file) => {
        if (!file || active.get(dir) !== watcher) return
        const name = posNorm(String(file))
        if (name.split('/').some((part) => IGNORED.has(part))) return
        const path = resolve(dir, name),
          ui = ui_li.some((base) => isPathIn(base, path)),
          config = path === conf_file
        if (
          config ||
          name.endsWith('.md') ||
          name.endsWith('.nt') ||
          name.endsWith('.js') ||
          name.endsWith(ui ? '.styl' : '.pug')
        )
          schedule(name, ui, config)
      })
      return watcher
    },
    sync = (conf) => {
      const [dirs, next_ui] = rootsOf(conf),
        next_file = join(realDir(conf.site_dir), basename(conf.conf_path)),
        added = new Map()
      try {
        for (const dir of dirs)
          if (!active.has(dir)) added.set(dir, listen(dir))
      } catch (err) {
        closeAll(added)
        throw err
      }
      for (const [dir, watcher] of active) {
        if (dirs.includes(dir)) continue
        watcher.close()
        active.delete(dir)
      }
      for (const [dir, watcher] of added) active.set(dir, watcher)
      ui_li = next_ui
      conf_file = next_file
    }
  return [sync, () => closeAll(active)]
}
