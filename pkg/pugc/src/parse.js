import { readFileSync } from 'node:fs'
import lex from 'pug-lexer'
import link from 'pug-linker'
import load from 'pug-load'
import parse from 'pug-parser'
import { ERR_PUGC_PARSE } from './const.js'

const parseRaw = (src, filename) =>
    parse(lex(src, { filename }), { filename, src }),
  // Flatten nested Block nodes produced by pug-linker for `include` partials
  blockFlat = (node) => {
    if (!node || typeof node !== 'object') return node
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
export const pugAstParse = (src, filename = 'tpl.pug', basedir = '') => {
    try {
      const raw_ast = parseRaw(src, filename),
        loaded = load(raw_ast, {
          lex,
          parse,
          basedir: basedir || undefined,
          read: (p) => readFileSync(p, 'utf8')
        })
      return blockFlat(link(loaded))
    } catch (err) {
      throw [ERR_PUGC_PARSE, filename, err?.message || String(err)]
    }
  },
  // Read and parse a Pug file from disk
  pugFileParse = (file_path, basedir = '') =>
    pugAstParse(readFileSync(file_path, 'utf8'), file_path, basedir)
