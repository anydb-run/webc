import { dirname } from 'node:path'
import { condChain, htmlEsc, litEval } from './analyze.js'
import { ERR_PUGC_UNSUPPORTED, VOID_TAG_SET } from './const.js'
import { pugAstParse, pugFileParse } from './parse.js'

// Runtime helpers passed to compiled SSR functions (zero with-statement, zero DOM deps)
const ssrEsc = htmlEsc,
  ssrCls = (...part_li) => {
    let out = ''
    for (let i = 0; i < part_li.length; ++i) {
      const p = part_li[i]
      if (!p) continue
      const s = Array.isArray(p) ? ssrCls(...p) : String(p).trim()
      if (s) out = out ? out + ' ' + s : s
    }
    return out
  },
  ssrAttr = (name, val) => {
    if (val == null || val === false) return ''
    return val === true ? ' ' + name : ' ' + name + '="' + ssrEsc(val) + '"'
  },
  emitAttrs = (attrs = [], strip_key = false) => {
    const static_cls_li = [],
      dyn_cls_li = [],
      parts = []

    for (const attr of attrs) {
      const { name, val } = attr
      if (strip_key && name === 'key') continue
      const [is_lit, lit_val] = litEval(val)
      if (name === 'class') {
        if (is_lit) {
          const clean = String(lit_val || '').trim()
          if (clean) static_cls_li.push(clean)
        } else {
          dyn_cls_li.push(lit_val)
        }
        continue
      }
      if (is_lit) {
        if (lit_val == null || lit_val === false) continue
        parts.push(
          JSON.stringify(
            lit_val === true
              ? ' ' + name
              : ' ' + name + '="' + ssrEsc(lit_val) + '"'
          )
        )
      } else {
        parts.push('__a(' + JSON.stringify(name) + ',(' + lit_val + '))')
      }
    }

    if (dyn_cls_li.length > 0) {
      const cls_args = [
        ...static_cls_li.map((s) => JSON.stringify(s)),
        ...dyn_cls_li.map((e) => '(' + e + ')')
      ]
      parts.unshift('__a("class",__c(' + cls_args.join(',') + '))')
    } else if (static_cls_li.length > 0) {
      parts.unshift(
        JSON.stringify(' class="' + ssrEsc(static_cls_li.join(' ')) + '"')
      )
    }

    return parts
  },
  genBlock = (ast_block, out_li, strip_root_key = false) => {
    let static_buf = ''
    const flush = () => {
        if (static_buf) {
          out_li.push('_o+=' + JSON.stringify(static_buf) + ';')
          static_buf = ''
        }
      },
      nodes = ast_block?.nodes || []

    for (let i = 0; i < nodes.length; ++i) {
      const node = nodes[i]
      if (node.type === 'Comment' || node.type === 'BlockComment') continue

      if (node.type === 'Doctype') {
        static_buf += '<!doctype ' + (node.val || 'html') + '>'
        continue
      }

      if (node.type === 'Text') {
        static_buf += ssrEsc(node.val)
        continue
      }

      if (node.type === 'Code') {
        flush()
        if (!node.buffer) {
          out_li.push(String(node.val) + ';')
        } else if (node.mustEscape) {
          out_li.push('_o+=__e(' + node.val + ');')
        } else {
          out_li.push('_o+=((' + node.val + ')??"");')
        }
        continue
      }

      if (node.type === 'Tag') {
        const tag = node.name,
          is_void = VOID_TAG_SET.has(tag),
          attr_parts = emitAttrs(node.attrs, strip_root_key)
        static_buf += '<' + tag
        if (attr_parts.length > 0) {
          flush()
          out_li.push('_o+=' + attr_parts.join('+') + ';')
        }
        static_buf += '>'
        if (!is_void) {
          if (node.block?.nodes?.length) {
            flush()
            genBlock(node.block, out_li, false)
          }
          static_buf += '</' + tag + '>'
        }
        continue
      }

      if (node.type === 'Conditional') {
        flush()
        const chain = condChain(node)
        for (let b = 0; b < chain.length; ++b) {
          const [test, blk] = chain[b]
          if (b === 0) out_li.push('if(' + test + '){')
          else if (test) out_li.push('else if(' + test + '){')
          else out_li.push('else{')
          genBlock(blk, out_li, false)
          out_li.push('}')
        }
        continue
      }

      if (node.type === 'Each') {
        flush()
        const obj_id = '_l' + out_li.length,
          idx_id = node.key || '_i' + out_li.length,
          val_id = node.val
        out_li.push('const ' + obj_id + '=' + node.obj + '||[];')
        out_li.push(
          'for(let ' +
            idx_id +
            '=0;' +
            idx_id +
            '<' +
            obj_id +
            '.length;++' +
            idx_id +
            '){'
        )
        out_li.push('const ' + val_id + '=' + obj_id + '[' + idx_id + '];')
        genBlock(node.block, out_li, true)
        out_li.push('}')
        continue
      }

      throw [ERR_PUGC_UNSUPPORTED, node.type]
    }

    flush()
  },
  // Compile a Pug AST into an executable pure JS SSR function: (p, s, c, h) => html_str
  astToSsrFn = (ast, param_li = ['p', 's', 'c', 'h']) => {
    const body_li = ['"use strict";let _o="";']
    genBlock(ast, body_li, false)
    body_li.push('return _o;')
    const fn = new Function(
        ...param_li,
        '__e',
        '__a',
        '__c',
        body_li.join('\n')
      ),
      arity = param_li.length
    return (...arg_li) => {
      const aligned = []
      for (let i = 0; i < arity; ++i) aligned.push(arg_li[i])
      return fn(...aligned, ssrEsc, ssrAttr, ssrCls)
    }
  }

// Compile Pug source string into a clean SSR HTML renderer function
export const ssrCompile = (
    src,
    filename = 'tpl.pug',
    basedir = '',
    param_li = ['p', 's', 'c', 'h']
  ) => astToSsrFn(pugAstParse(src, filename, basedir), param_li),
  // Compile a Pug file on disk into a clean SSR HTML renderer function
  ssrCompileFile = (file_path, basedir = '', param_li = ['p', 's', 'c', 'h']) =>
    astToSsrFn(pugFileParse(file_path, basedir || dirname(file_path)), param_li)
