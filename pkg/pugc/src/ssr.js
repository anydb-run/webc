import { dirname } from 'node:path'
import { condChain } from './analyze.js'
import { attrHtml, attrParts, htmlEsc } from './attr.js'
import { $cls } from './rt.js'
import { ERR_PUGC_UNSUPPORTED, VOID_TAG_SET } from './const.js'
import { isStr } from '@webc.site/compile/type.js'
import { pugAstParse, pugFileParse } from './parse.js'

const attrCodeBuild = (attrs, strip_key) => {
    const [parts, classes] = attrParts(attrs, strip_key),
      code = parts.map((part) =>
        isStr(part)
          ? JSON.stringify(part)
          : '__a(' + JSON.stringify(part[0]) + ',(' + part[1] + '))'
      )
    if (classes.length)
      code.unshift('__a("class",__c(' + classes.join(',') + '))')
    return code
  },
  blockGen = (ast_block, out_li, strip_root_key = false) => {
    let static_buf = ''
    const flush = () => {
        if (static_buf) {
          out_li.push('_o+=' + JSON.stringify(static_buf) + ';')
          static_buf = ''
        }
      },
      node_li = ast_block?.nodes || []

    for (let i = 0; i < node_li.length; ++i) {
      const node = node_li[i]
      if (node.type === 'Comment' || node.type === 'BlockComment') continue

      if (node.type === 'Doctype') {
        static_buf += '<!doctype ' + (node.val || 'html') + '>'
        continue
      }

      if (node.type === 'Text') {
        static_buf += htmlEsc(node.val)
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
          attr_part_li = attrCodeBuild(node.attrs, strip_root_key)
        static_buf += '<' + tag
        if (attr_part_li.length > 0) {
          flush()
          out_li.push('_o+=' + attr_part_li.join('+') + ';')
        }
        static_buf += '>'
        if (!is_void) {
          if (node.block?.nodes?.length) {
            flush()
            blockGen(node.block, out_li, false)
          }
          static_buf += '</' + tag + '>'
        }
        continue
      }

      if (node.type === 'Conditional') {
        flush()
        const chain_li = condChain(node)
        for (let b = 0; b < chain_li.length; ++b) {
          const [test, blk] = chain_li[b]
          if (b === 0) out_li.push('if(' + test + '){')
          else if (test) out_li.push('else if(' + test + '){')
          else out_li.push('else{')
          blockGen(blk, out_li, false)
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
        blockGen(node.block, out_li, true)
        out_li.push('}')
        continue
      }

      throw [ERR_PUGC_UNSUPPORTED, node.type]
    }

    flush()
  },
  // Compile a Pug AST into an executable strict-mode SSR renderer: (p, s, c, h) => html_str
  astToSsrFn = (ast, param_li = ['p', 's', 'c', 'h']) => {
    const body_li = ['"use strict";let _o="";']
    blockGen(ast, body_li, false)
    body_li.push('return _o;')
    const fn = new Function(
        ...param_li,
        '__e',
        '__a',
        '__c',
        body_li.join('\n')
      ),
      arity = param_li.length
    if (arity === 4)
      return (p, s, c, h) => fn(p, s, c, h, htmlEsc, attrHtml, $cls)
    return (...arg_li) => {
      arg_li.length = arity
      return fn(...arg_li, htmlEsc, attrHtml, $cls)
    }
  }

// Compile Pug source string or file into a clean SSR HTML renderer
export const ssrCompile = (
    src,
    filename = 'tpl.pug',
    basedir = '',
    param_li = ['p', 's', 'c', 'h'],
    pug_dirs = []
  ) => astToSsrFn(pugAstParse(src, filename, basedir, pug_dirs), param_li),
  ssrCompileFile = (
    file_path,
    basedir = '',
    param_li = ['p', 's', 'c', 'h'],
    pug_dirs = []
  ) =>
    astToSsrFn(
      pugFileParse(file_path, basedir || dirname(file_path), pug_dirs),
      param_li
    )
