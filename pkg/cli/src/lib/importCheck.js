import { dirname, join, relative, resolve } from 'node:path'
import read from '@1-/read'
import { isStr } from '@webc.site/compile/type.js'
import { specScan } from '@webc.site/compile/dep_li.js'
import { posNorm } from '@webc.site/compile/fs.js'
import { UI_ALIAS_PFX } from '@webc.site/compile/source.js'

const TOOL_RE = /^@webc\.site\/(3d|cli|compile|pugc|rsbuild|site)(?:\/|$)/,
  JS_SUFFIX_LI = [
    '.js',
    '.mjs',
    '.cjs',
    '/index.js',
    '/index.mjs',
    '/index.cjs'
  ],
  adapter = (name) => name.endsWith('.api') || name.endsWith('.hix'),
  netBoundary = (target, root, specifiers) => {
    const prefix = target.startsWith('ui/') ? 'ui/' : root
    if (!target.startsWith(prefix)) return false
    const name = target.slice(prefix.length).split('/')[0]
    if (adapter(name)) return true
    if (name !== 'net') return false
    // Views can report a failed import or subscribe to errors without doing I/O.
    return !specifiers?.every(({ imported }) =>
      ['netError', 'setOnError'].includes(imported?.name)
    )
  },
  forbidden = (file, target) => {
    if (file.startsWith('backend/')) return false
    if (target.startsWith('backend/')) return true
    if (file.startsWith('site/')) return false
    return (
      target.startsWith('site/') ||
      (file.startsWith('ui/') && target.startsWith('pkg/'))
    )
  },
  cycleCheck = (graph, report) => {
    const seen = new Set(),
      active = new Map(),
      path = [],
      visit = (file) => {
        seen.add(file)
        active.set(file, path.length)
        path.push(file)
        for (const [target, offset] of graph.get(file)) {
          if (active.has(target))
            report(
              file,
              offset,
              'import-cycle',
              [...path.slice(active.get(target)), target].join(' -> ')
            )
          else if (!seen.has(target)) visit(target)
        }
        path.pop()
        active.delete(file)
      }
    for (const file of graph.keys()) if (!seen.has(file)) visit(file)
  }

export const lineOf = (src, idx) => {
  let line = 1
  for (
    let i = src.indexOf('\n');
    i >= 0 && i < idx;
    i = src.indexOf('\n', i + 1)
  )
    ++line
  return line
}

// Keep lazy edges for publication and layer checks, not module initialization.
export default async (cwd, ui_root, file_li, check, err_li) => {
  const graph = new Map(file_li.map((file) => [file, []])),
    source = new Map(),
    summary = new Map(),
    alias = new Map(),
    report = (file, offset, rule, message) => {
      err_li.push({
        file,
        line: lineOf(source.get(file), offset),
        rule,
        message
      })
    },
    local = (path) => posNorm(relative(cwd, path)),
    webc_prefix = local(ui_root) + '/',
    targetOf = (file, spec) => {
      if (spec.startsWith('.')) return posNorm(join(dirname(file), spec))
      if (spec.startsWith(UI_ALIAS_PFX))
        return local(resolve(ui_root, spec.slice(UI_ALIAS_PFX.length)))
      const target = alias.get(spec)
      if (target) return target
      if (TOOL_RE.test(spec)) return 'pkg/' + spec.slice('@webc.site/'.length)
    }
  for (const path of new Bun.Glob('pkg/*/package.json').scanSync({ cwd })) {
    const { name, exports } = JSON.parse(await read(join(cwd, path)))
    for (const [key, value] of Object.entries(exports ?? {}))
      if (isStr(value))
        alias.set(name + key.slice(1), posNorm(join(dirname(path), value)))
  }
  for (const [file, edge_li] of graph) {
    const path = resolve(cwd, file),
      code = await read(path),
      client = file.startsWith('site/') || file.startsWith('ui/'),
      component = file.startsWith('ui/') && file.split('/')[1],
      view = component && component !== 'net' && !adapter(component),
      call =
        component && component !== 'net'
          ? (callee) => {
              const { name, object, property, start } = callee
              if (
                name === 'fetch' ||
                (['window', 'globalThis', 'self'].includes(object?.name) &&
                  (property?.name ?? property?.value) === 'fetch')
              )
                report(
                  file,
                  start,
                  'ui-network',
                  'use net in the component.api adapter'
                )
            }
          : undefined,
      edge = (raw, eager, offset, specifiers) => {
        const spec = raw.split(/[?#]/, 1)[0],
          target = targetOf(file, spec)
        if (!target) return
        if (view && netBoundary(target, webc_prefix, specifiers))
          report(
            file,
            offset,
            'ui-network',
            'inject callbacks from ' +
              component +
              '.api instead of importing ' +
              target
          )
        if (forbidden(file, target))
          report(file, offset, 'import-layer', file + ' -> ' + target)
        if (!eager || /[?&](raw|url)(?:[&#]|$)/.test(raw)) return
        if (graph.has(target)) return edge_li.push([target, offset])
        for (const suffix of JS_SUFFIX_LI) {
          if (graph.has(target + suffix)) {
            edge_li.push([target + suffix, offset])
            break
          }
        }
      }
    source.set(file, code)
    if (client) check(file, code)
    const scan = specScan(code, path, client, edge, call)
    if (client) summary.set(path, scan)
  }
  cycleCheck(graph, report)
  return summary
}
