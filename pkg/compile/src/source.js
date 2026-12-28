import {
  existsSync,
  lstatSync,
  readdirSync,
  readFileSync,
  readlinkSync
} from 'node:fs'
import {
  basename,
  dirname,
  extname,
  join,
  relative,
  resolve,
  sep
} from 'node:path'
import { isDir, isPathIn, realDir } from './fs.js'
import { specScan as jsSpecScan } from './dep_li.js'

const STYL_REF_RE =
    /\/\*[^]*?\*\/|^\s*\/\/.*$|@(?:import|require)\s+['"]([^'"]+)['"]|\burl\(\s*['"]?([^'")]+)['"]?\s*\)/gim,
  PUG_REF_RE = /^\s*(?:include(?::[\w-]+)?|extends)\s+['"]?([^\s'"]+)/gm,
  SKIP = new Set(['node_modules', 'dist', 'i18n', 'bench.js']),
  SOURCE = /\.(?:[cm]?js|styl|css|pug)$/,
  skip = (name, demo) =>
    name.startsWith('.') || SKIP.has(name) || (!demo && name === 'demo')

export const UI_ALIAS_PFX = '@webc.site/ui/',
  specScan = (file, strict = false) => {
    const src = readFileSync(file, 'utf8')
    if (/\.[cm]?js$/.test(file)) return jsSpecScan(src, file, strict)
    const rel_li = [],
      bare_li = [],
      re = file.endsWith('.pug') ? PUG_REF_RE : STYL_REF_RE
    for (const [, path, url] of src.matchAll(re)) {
      const spec = (path || url)?.trim()
      if (!spec || /^(?:[\w-]+:|[/#])/.test(spec)) continue
      if (spec.startsWith(UI_ALIAS_PFX)) bare_li.push(spec)
      else rel_li.push(spec)
    }
    return [rel_li, bare_li]
  }

// Keep logical paths for linked components. Share summaries only within this build.
export const depGraph = (root_li, alias_root, expand) => {
  const files = new Map(),
    scan = (file) => {
      if (!files.has(file)) files.set(file, specScan(file, true))
      return files.get(file)
    },
    dependencies = (dir, demo = false, entry_li = []) => {
      const deps = new Map(),
        queue = new Map()
      let via = []
      const follow = (path, importer) => {
          let trail = via
          for (const root of root_li) {
            if (!isPathIn(root, path)) continue
            const [name, ...parts] = relative(root, path).split(sep),
              comp = join(root, name)
            if (comp !== dir) {
              if (!deps.has(comp)) deps.set(comp, via)
              // An explicit import may point into a directory skipped by discovery.
              if (!parts.some((part) => skip(part, false))) return
              if (via.at(-1) !== name) trail = [...via, name]
            }
            break
          }
          if (importer && !extname(path)) {
            const suffix = extname(importer)
            path = isDir(path) ? join(path, 'index' + suffix) : path + suffix
          }
          if (SOURCE.test(path) && !queue.has(path) && existsSync(path))
            queue.set(path, trail)
        },
        // Keep the logical component name even when the target directory is a link.
        followLink = (file) => {
          const target = resolve(dirname(file), readlinkSync(file))
          follow(target)
          const real = realDir(target)
          if (real !== target) follow(real)
        },
        discover = (base) => {
          const entries = readdirSync(base, { withFileTypes: true })
          entries.sort((a, b) =>
            a.name < b.name ? -1 : a.name > b.name ? 1 : 0
          )
          for (const entry of entries) {
            if (skip(entry.name, demo)) continue
            const file = join(base, entry.name)
            if (entry.isDirectory()) discover(file)
            else {
              if (entry.isSymbolicLink()) followLink(file)
              if (SOURCE.test(file)) queue.set(file, via)
            }
          }
        }
      if (isDir(dir)) discover(dir)
      for (const entry of entry_li) {
        follow(entry)
        if (lstatSync(entry, { throwIfNoEntry: false })?.isSymbolicLink())
          followLink(entry)
        else {
          const real = realDir(entry)
          if (real !== entry) follow(real)
        }
      }
      for (const [file, trail] of queue) {
        via = trail
        const [rel_li, bare_li] = scan(file)
        for (const spec of rel_li) {
          const path = resolve(dirname(file), spec.split(/[?#]/, 1)[0])
          if (expand && dirname(path) === join(dir, '.gen'))
            expand(path, follow)
          else follow(path, file)
        }
        for (const raw of bare_li) {
          const spec = raw.split(/[?#]/, 1)[0]
          if (spec.startsWith(UI_ALIAS_PFX))
            follow(resolve(alias_root, spec.slice(UI_ALIAS_PFX.length)), file)
          else expand?.(spec, follow)
        }
      }
      return deps
    }
  return [scan, dependencies]
}

// Visit once, dependencies first. A cycle must not hide an outgoing draft edge.
export const depWalk = (dir_li, dependencies, check) => {
  const seen = new Set(),
    chain = [],
    order = [],
    visit = (dir) => {
      if (seen.has(dir)) return
      seen.add(dir)
      chain.push(basename(dir))
      check(dir, chain)
      for (const [dep, via] of dependencies(dir)) {
        chain.push(...via)
        visit(dep)
        chain.length -= via.length
      }
      chain.pop()
      order.push(dir)
    }
  for (const dir of dir_li) visit(dir)
  return order
}
