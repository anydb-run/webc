import { relative } from 'node:path'
import MagicString from 'magic-string'
import { astVisit, fileParse } from '../ast.js'
import {
  ERR_KEY_MISSING,
  ERR_MACRO_ARG,
  MODE_DEV,
  MODE_COMP
} from '../const.js'
import { posNorm, realDir } from '../fs.js'
import { sourceRead } from './compile.js'
import { compDirFind } from './scan.js'
import { I18N_ENTRY, I18N_DEV } from '../entry.js'
import { importRefs } from '../ref_li.js'

const MACRO_NAME = '$i18n',
  DEV_FN = 'i18nDev',
  COMP_FN = 'i18nComp',
  argsCode = (...arg_li) => arg_li.map((arg) => JSON.stringify(arg)).join(', '),
  // Numeric properties read only the requested array slots, in callback order.
  bindingCode = (cb, file_path, key_map, named) => {
    if (cb?.type !== 'ArrowFunctionExpression')
      throw [ERR_MACRO_ARG, file_path, 'callback must be an arrow function']
    const binding_li = cb.params.map(({ type, name }) => {
      if (type !== 'Identifier')
        throw [ERR_MACRO_ARG, file_path, 'only plain identifier params allowed']
      if (!Object.hasOwn(key_map, name))
        throw [ERR_KEY_MISSING, file_path, name]
      return named ? name : key_map[name] + ':' + name
    })
    return (cb.async ? 'async ' : '') + '({' + binding_li.join(',') + '}) => '
  },
  macroParse = (code, file_path) => {
    if (!code.includes(MACRO_NAME)) return
    const file = fileParse(code, file_path, true),
      imports = new Map()
    for (const stmt of file.program.body) {
      if (
        stmt.type !== 'ImportDeclaration' ||
        !(
          stmt.source.value.startsWith('.') ||
          stmt.source.value.startsWith('@webc.site/ui/')
        ) ||
        !stmt.source.value.endsWith('/' + I18N_ENTRY)
      )
        continue
      for (const spec of stmt.specifiers) {
        if (spec.imported?.name === MACRO_NAME)
          imports.set(spec.local.name, [spec, stmt.source])
      }
    }
    if (!imports.size) return
    return { file, imports }
  },
  rewrite = (code, file_path, { file, imports }, keys, fn, ...args) => {
    const s = new MagicString(code),
      refs = importRefs(file, imports),
      dev = fn === DEV_FN,
      sources = new Set(),
      head = (fn === COMP_FN ? 'import.meta.url, ' : '') + argsCode(...args)
    for (const [name, [spec, source]] of imports) {
      s.overwrite(spec.start, spec.end, fn + ' as ' + name)
      if (dev) sources.add(source)
    }
    for (const source of sources)
      s.overwrite(
        source.start,
        source.end,
        JSON.stringify(source.value.slice(0, -I18N_ENTRY.length) + I18N_DEV)
      )
    astVisit(file.program, {
      CallExpression: (node) => {
        if (!refs.delete(node.callee)) return
        if (node.arguments.length !== 1 || node.optional)
          throw [ERR_MACRO_ARG, file_path, 'expected one direct arrow callback']
        const [cb] = node.arguments,
          binding = bindingCode(cb, file_path, keys, dev)
        s.overwrite(cb.start, cb.body.start, head + ', ' + binding)
      }
    })
    if (refs.size)
      throw [ERR_MACRO_ARG, file_path, '$i18n must be called directly']
    return {
      code: s.toString(),
      map: fn === COMP_FN ? null : s.generateMap({ hires: true })
    }
  }

// Resolve the dictionary only for modules importing the macro.
export const i18nFile = async (
  code,
  file_path,
  root,
  from_lang,
  { mode, manifest, demo_manifest, ext_map }
) => {
  const parsed = macroParse(code, file_path)
  if (!parsed) return
  const base = realDir(root),
    dir = compDirFind(file_path, base, from_lang, ext_map)
  if (!dir)
    throw new Error('Missing i18n/' + from_lang + '/_.nt for ' + file_path)
  const key = posNorm(relative(base, dir)),
    emit = rewrite.bind(null, code, file_path, parsed)
  if (mode === MODE_DEV)
    return emit(await sourceRead(dir, from_lang), DEV_FN, key)
  const comp = manifest[key]
  if (comp)
    return mode === MODE_COMP
      ? // Entries and split chunks are both one level below the download root.
        emit(
          comp.keys,
          COMP_FN,
          from_lang,
          comp.lang_li,
          '../' + key + '/i18n/'
        )
      : emit(comp.keys, 'i18nReg', comp.id)
  const demo = demo_manifest?.[key]
  if (demo)
    return emit(
      demo.keys,
      'i18nDemo',
      from_lang,
      demo.lang_li,
      demo.prefix,
      demo.hash_li
    )
  throw new Error(
    'Missing i18n manifest entry for ' + key + ' (' + file_path + ')'
  )
}
