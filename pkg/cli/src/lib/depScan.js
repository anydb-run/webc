import { existsSync, readFileSync, statSync } from 'node:fs'
import {
  basename,
  dirname,
  isAbsolute,
  join,
  relative,
  resolve,
  sep
} from 'node:path'
import { astVisit, jsParse } from '@webc.site/compile/ast.js'
import { isPathIn } from '@webc.site/compile/fs.js'
import { walkFiles } from '@webc.site/compile/scan.js'
import { isStr } from '@webc.site/compile/type.js'
import { siteViewsOf } from '@webc.site/site/nav.js'
import { SITE_SRC_DIR, viewResolve } from '@webc.site/site/resolve.js'
import { DEFAULT_SITE_DIR, ERR_CLI, ERR_COMP_NOT_FOUND } from '../const.js'

const STYL_REF_RE =
    /(?:@(?:import|require)\s+['"]([^'"]+)['"]|url\(\s*['"]?([^'")]+)['"]?\s*\))/g,
  PUG_REF_RE = /^\s*(?:include|extends)\s+([^\s]+)/gm,
  SKIP_DIR_SET = new Set(['demo', '.gen', 'node_modules', 'dist']),
  UI_ALIAS_PFX = '@webc.site/ui/',
  SITE_ALIAS_PFX = '@webc.site/site/',
  DATA_ALIAS = '@webc.site/data',
  isSkipped = (base, file) =>
    basename(file) === 'bench.js' ||
    relative(base, file)
      .split(sep)
      .some((seg) => SKIP_DIR_SET.has(seg)),
  // Extract [rel_li, bare_li] module specifiers from JS (via AST), Stylus, and Pug files
  specScan = (file) => {
    const is_js = file.endsWith('.js'),
      is_styl = !is_js && file.endsWith('.styl'),
      is_pug = !is_js && !is_styl && file.endsWith('.pug')
    if (!is_js && !is_styl && !is_pug) return [[], []]
    const src = readFileSync(file, 'utf8'),
      rel_li = [],
      bare_li = []
    if (is_js) {
      let program
      try {
        program = jsParse(src, file)
      } catch (err) {
        throw [ERR_CLI, 'failed to parse ' + file + ': ' + err.message]
      }
      const collect = ({ source }) => {
        const spec = source?.value
        if (!isStr(spec)) return
        if (spec.startsWith('./') || spec.startsWith('../')) rel_li.push(spec)
        else if (!spec.startsWith('node:') && !spec.startsWith('bun:'))
          bare_li.push(spec)
      }
      astVisit(program, {
        ImportDeclaration: collect,
        ExportNamedDeclaration: collect,
        ExportAllDeclaration: collect,
        ImportExpression: collect
      })
      return [rel_li, bare_li]
    }
    if (is_styl) {
      for (const m of src.matchAll(STYL_REF_RE)) {
        const spec = m[1] || m[2]
        if (spec?.startsWith('.')) rel_li.push(spec)
      }
    } else {
      for (const m of src.matchAll(PUG_REF_RE)) {
        if (m[1]?.startsWith('.')) rel_li.push(m[1])
      }
    }
    return [rel_li, bare_li]
  },
  topCompIn = (root, file, spec) => {
    const rel = relative(root, resolve(dirname(file), spec))
    if (!rel || rel === '..' || rel.startsWith('..' + sep) || isAbsolute(rel))
      return ''
    return rel.split(sep)[0]
  },
  // Direct sibling component dependencies of one component under root
  depScan = (root, name) => {
    const dir = join(root, name),
      dep_set = new Set()
    for (const file of walkFiles(dir)) {
      if (isSkipped(dir, file)) continue
      const [rel_li] = specScan(file)
      for (const spec of rel_li) {
        const top = topCompIn(root, file, spec)
        if (top && top !== name) dep_set.add(top)
      }
    }
    return [...dep_set]
  }

// Transitive closure of components under source root, dependencies first
export const depClosure = (root, name_li) => {
    const seen = new Set(),
      out_li = [],
      visit = (name) => {
        if (seen.has(name)) return
        seen.add(name)
        if (
          !name ||
          name === '.' ||
          name === '..' ||
          /[/\\]/.test(name) ||
          !statSync(join(root, name), { throwIfNoEntry: false })?.isDirectory()
        ) {
          throw [ERR_COMP_NOT_FOUND, 'component not found: ' + name]
        }
        for (const dep of depScan(root, name)) visit(dep)
        out_li.push(name)
      }
    name_li.forEach(visit)
    return out_li
  },
  // Scan project site_dir and ui/ plus active built-in @webc.site/site views/runtime enabled by site.nt
  projectDeps = (
    cwd,
    root,
    target,
    site_rel = DEFAULT_SITE_DIR,
    site_src = SITE_SRC_DIR
  ) => {
    const dep_set = new Set(),
      builtin_li = [],
      seen_builtin_set = new Set(),
      site_dir = resolve(cwd, site_rel),
      scan_dir_li = [site_dir, resolve(cwd, 'ui')],
      addComp = (name) => {
        if (name && existsSync(join(root, name))) dep_set.add(name)
      },
      enqueueBuiltin = (file) => {
        if (
          !file ||
          seen_builtin_set.has(file) ||
          !existsSync(file) ||
          !isPathIn(site_src, file)
        )
          return
        seen_builtin_set.add(file)
        builtin_li.push(file)
      },
      handleBare = (spec) => {
        if (spec.startsWith(UI_ALIAS_PFX)) {
          addComp(spec.slice(UI_ALIAS_PFX.length).split('/')[0])
        } else if (spec === DATA_ALIAS) {
          enqueueBuiltin(join(site_src, 'data/prod.js'))
          enqueueBuiltin(join(site_src, 'data/dev.js'))
          enqueueBuiltin(join(site_src, 'data/app.js'))
        } else if (spec.startsWith(SITE_ALIAS_PFX)) {
          enqueueBuiltin(join(site_src, spec.slice(SITE_ALIAS_PFX.length)))
        }
      }

    let uses_view_load = false

    for (const base of scan_dir_li) {
      if (!existsSync(base)) continue
      for (const file of walkFiles(base)) {
        if (isSkipped(base, file)) continue
        const [rel_li, bare_li] = specScan(file)
        for (const spec of rel_li) {
          addComp(topCompIn(target, file, spec))
          if (spec.endsWith('/.gen/viewLoad.js')) uses_view_load = true
          else if (
            spec.endsWith('/.gen/context.js') &&
            existsSync(join(site_dir, 'i18n'))
          ) {
            addComp('$i18n')
          }
        }
        for (const spec of bare_li) handleBare(spec)
      }
    }

    if (uses_view_load) {
      for (const name of siteViewsOf(site_dir)) {
        const [is_local, resolved] = viewResolve(site_dir, name)
        if (!is_local && resolved.startsWith(SITE_ALIAS_PFX)) {
          enqueueBuiltin(join(site_src, resolved.slice(SITE_ALIAS_PFX.length)))
        }
      }
    }

    for (let i = 0; i < builtin_li.length; ++i) {
      const file = builtin_li[i],
        [rel_li, bare_li] = specScan(file)
      for (const spec of bare_li) handleBare(spec)
      for (const spec of rel_li) {
        const next = resolve(dirname(file), spec)
        if (next.endsWith('.js')) enqueueBuiltin(next)
      }
    }

    return [...dep_set]
  }
