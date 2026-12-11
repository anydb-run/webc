import { readFileSync } from 'node:fs'
import lex from 'pug-lexer'
import link from 'pug-linker'
import load from 'pug-load'
import parse from 'pug-parser'
import { ERR_PUGC_PARSE } from './const.js'

const parseRaw = (src, filename) =>
  parse(lex(src, { filename }), { filename, src })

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
      return link(loaded)
    } catch (err) {
      throw [ERR_PUGC_PARSE, filename, err?.message || String(err)]
    }
  },
  // Read and parse a Pug file from disk
  pugFileParse = (file_path, basedir = '') =>
    pugAstParse(readFileSync(file_path, 'utf8'), file_path, basedir)
