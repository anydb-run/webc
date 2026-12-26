import { existsSync, readFileSync } from 'node:fs'
import { dirname, extname, isAbsolute, relative, resolve } from 'node:path'
import lex from 'pug-lexer'
import link from 'pug-linker'
import load from 'pug-load'
import parse from 'pug-parser'
import { ERR_PUGC_PARSE } from './const.js'

const parseRaw = (src, filename) =>
    parse(lex(src, { filename }), { filename, src }),
  inDir = (dir, file) => {
    const rel = relative(dir, file)
    return !rel.startsWith('..') && !isAbsolute(rel)
  },
  // Resolve includes across override/fallback dirs without hijacking unrelated dirs
  includeResolver = (dir_li, onMissing) => (filename, source, options) => {
    const is_abs = filename.startsWith('/'),
      base = is_abs ? options.basedir : dirname(source),
      name = extname(filename) ? filename : filename + '.pug',
      rel = is_abs ? name.slice(1) : name,
      cand_li = []
    if (is_abs) {
      for (const dir of [...dir_li, base])
        if (dir) cand_li.push(resolve(dir, rel))
    } else {
      const owner = dir_li.find((dir) => dir && inDir(dir, base))
      if (owner) {
        const sub = relative(owner, base)
        for (const dir of dir_li) if (dir) cand_li.push(resolve(dir, sub, rel))
      } else {
        if (base) cand_li.push(resolve(base, rel))
        for (const dir of dir_li) if (dir) cand_li.push(resolve(dir, rel))
      }
    }
    for (const cand of cand_li) {
      if (existsSync(cand)) return cand
      onMissing?.(cand)
    }
    return cand_li[cand_li.length - 1] || resolve(base, rel)
  },
  // Flatten nested Block nodes produced by pug-linker for `include` partials
  blockFlat = (node) => {
    if (node?.constructor !== Object) return node
    if (node.type === 'Block' && node.nodes?.constructor === Array) {
      const flat_li = []
      for (const child of node.nodes) {
        blockFlat(child)
        if (child?.type === 'Block' && child.nodes?.constructor === Array) {
          flat_li.push(...child.nodes)
        } else {
          flat_li.push(child)
        }
      }
      node.nodes = flat_li
      return node
    }
    if (node.block) blockFlat(node.block)
    if (node.consequent) blockFlat(node.consequent)
    if (node.alternate) blockFlat(node.alternate)
    return node
  }

// Parse Pug source string with optional filename/basedir and resolve includes via pug-load + pug-linker
export const pugAstParse = (
    src,
    filename = 'tpl.pug',
    basedir = '',
    pug_dirs = [],
    onDep,
    onMissing
  ) => {
    try {
      const raw_ast = parseRaw(src, filename),
        loaded = load(raw_ast, {
          lex,
          parse,
          basedir: basedir || undefined,
          ...(pug_dirs.length && {
            resolve: includeResolver(pug_dirs, onMissing)
          }),
          read: (p) => {
            onDep?.(p)
            return readFileSync(p, 'utf8')
          }
        })
      return blockFlat(link(loaded))
    } catch (err) {
      throw [ERR_PUGC_PARSE, filename, err?.message || String(err)]
    }
  },
  // Read and parse a Pug file from disk
  pugFileParse = (file_path, basedir = '', pug_dirs = [], onDep, onMissing) =>
    pugAstParse(
      readFileSync(file_path, 'utf8'),
      file_path,
      basedir,
      pug_dirs,
      onDep,
      onMissing
    )
