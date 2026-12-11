import { dirname } from 'node:path'
import { blockAnalyze } from './analyze.js'
import {
  DEFAULT_RT_SPEC,
  OP_ATTR,
  OP_CLS,
  OP_EACH,
  OP_IF,
  OP_RAW,
  OP_TEXT
} from './const.js'
import { pugAstParse, pugFileParse } from './parse.js'

const pathExpr = (path, root_name) => {
    let expr = root_name + '[' + path[0] + ']'
    for (let i = 1; i < path.length; ++i) {
      expr = '$f(' + expr + ')'
      for (let s = 0; s < path[i]; ++s) expr = '$n(' + expr + ')'
    }
    return expr
  },
  // Emit a nested block factory using $$ internal identifiers so template vars can never shadow compiler state
  blockEmit = (ir, tpl_li, id_box, param_sig, is_top = false) => {
    const [html, op_li, decl_li, stmt_li, sub_li] = ir,
      tpl_id = '$$T' + tpl_li.length,
      fn_id = '$$B' + id_box[0]++

    tpl_li.push('const ' + tpl_id + '=$tpl(' + JSON.stringify(html) + ');')

    const path_var_map = new Map(),
      node_decls = [],
      ctrl_decls = [],
      un_names = [],
      patch_lines = [],
      nested_fns = []

    const nodeVar = (path) => {
      const k = path.join('.')
      let v = path_var_map.get(k)
      if (!v) {
        v = '$$e' + path_var_map.size
        path_var_map.set(k, v)
        node_decls.push('const ' + v + '=' + pathExpr(path, '$$r') + ';')
      }
      return v
    }

    let slot_idx = 0

    for (const op of op_li) {
      const kind = op[0],
        path = op[1],
        el_v = nodeVar(path)

      if (kind === OP_TEXT) {
        const si = slot_idx++
        patch_lines.push(
          'const $$v' +
            si +
            '=(' +
            op[2] +
            ');if($$d[' +
            si +
            ']!==$$v' +
            si +
            ')$t(' +
            el_v +
            ',$$d[' +
            si +
            ']=$$v' +
            si +
            ');'
        )
      } else if (kind === OP_RAW) {
        const si = slot_idx++
        patch_lines.push(
          'const $$v' +
            si +
            '=(' +
            op[2] +
            ');if($$d[' +
            si +
            ']!==$$v' +
            si +
            ')$h(' +
            el_v +
            ',$$d[' +
            si +
            ']=$$v' +
            si +
            ');'
        )
      } else if (kind === OP_ATTR) {
        const si = slot_idx++
        patch_lines.push(
          'const $$v' +
            si +
            '=(' +
            op[3] +
            ');if($$d[' +
            si +
            ']!==$$v' +
            si +
            ')$a(' +
            el_v +
            ',' +
            JSON.stringify(op[2]) +
            ',$$d[' +
            si +
            ']=$$v' +
            si +
            ');'
        )
      } else if (kind === OP_CLS) {
        const si = slot_idx++
        patch_lines.push(
          'const $$v' +
            si +
            '=$cls(' +
            op[2].join(',') +
            ');if($$d[' +
            si +
            ']!==$$v' +
            si +
            ')$c(' +
            el_v +
            ',$$d[' +
            si +
            ']=$$v' +
            si +
            ');'
        )
      } else if (kind === OP_IF) {
        const branch_li = op[2],
          ctrl_i = ctrl_decls.length,
          up_v = '$$if' + ctrl_i,
          un_v = '$$iu' + ctrl_i,
          br_names = []

        for (let b = 0; b < branch_li.length; ++b) {
          const [, sub_id] = branch_li[b],
            [sub_fn_id, sub_code] = blockEmit(
              sub_li[sub_id],
              tpl_li,
              id_box,
              '',
              false
            )
          nested_fns.push(sub_code)
          br_names.push(sub_fn_id)
        }

        ctrl_decls.push(
          'const [' +
            up_v +
            ',' +
            un_v +
            ']=$if(' +
            el_v +
            ',[' +
            br_names.join(',') +
            ']);'
        )
        un_names.push(un_v)

        const cond_parts = []
        for (let b = 0; b < branch_li.length; ++b) {
          const [test] = branch_li[b]
          if (test) cond_parts.push('(' + test + ')?' + b + ':')
          else cond_parts.push(String(b))
        }
        if (branch_li.length > 0 && branch_li[branch_li.length - 1][0]) {
          cond_parts.push('-1')
        }
        patch_lines.push(up_v + '(' + cond_parts.join('') + ');')
      } else if (kind === OP_EACH) {
        const [, , obj_expr, val_name, key_name, key_expr, sub_id] = op,
          ctrl_i = ctrl_decls.length,
          up_v = '$$ea' + ctrl_i,
          un_v = '$$eu' + ctrl_i,
          item_sig = key_name ? val_name + ',' + key_name : val_name,
          [sub_fn_id, sub_code] = blockEmit(
            sub_li[sub_id],
            tpl_li,
            id_box,
            item_sig,
            false
          )
        nested_fns.push(sub_code)
        const key_fn = key_expr
          ? '(' + item_sig + ')=>(' + key_expr + ')'
          : 'null'
        ctrl_decls.push(
          'const [' +
            up_v +
            ',' +
            un_v +
            ']=$each(' +
            el_v +
            ',' +
            sub_fn_id +
            ',' +
            key_fn +
            ');'
        )
        un_names.push(un_v)
        patch_lines.push(up_v + '((' + obj_expr + '));')
      }
    }

    const uniq_decls = [...new Set(decl_li)],
      outer_params = param_sig ? param_sig.split(',').filter(Boolean) : [],
      all_lets = [...new Set([...outer_params, ...uniq_decls])],
      let_line = all_lets.length > 0 ? 'let ' + all_lets.join(',') + ';' : '',
      patch_params = outer_params.map((_, i) => '$$p' + i).join(','),
      param_assigns = outer_params.map((n, i) => n + '=$$p' + i + ';').join(''),
      stmt_code = stmt_li.map((s) => s + ';').join('\n'),
      un_expr = '()=>$rmBlock($$r,[' + un_names.join(',') + '])',
      body_lines = [
        'const ' + fn_id + '=() => {',
        'const [$$f,$$r]=' + tpl_id + '(),$$d=[];',
        let_line,
        ...node_decls,
        ...nested_fns,
        ...ctrl_decls,
        'const $$u=(' + patch_params + ')=>{',
        param_assigns,
        stmt_code,
        ...patch_lines,
        '};',
        'return [$$f,$$r,$$u,' + un_expr + '];',
        '};'
      ]

    if (is_top) {
      return [
        fn_id,
        [
          ...body_lines,
          'export default (' + param_sig + ')=>{',
          'const [$$f,$$r,$$u,$$x]=' + fn_id + '();',
          '$$u(' + param_sig + ');',
          'return [$$f,$$r,$$u,$$x];',
          '};'
        ].join('\n')
      ]
    }
    return [fn_id, body_lines.join('\n')]
  },
  astToDomCode = (ast, rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h') => {
    const ir = blockAnalyze(ast, false),
      tpl_li = [],
      id_box = [0],
      [, fn_code] = blockEmit(ir, tpl_li, id_box, param_sig, true),
      import_line =
        'import{$a,$c,$cls,$each,$f,$h,$if,$n,$rmBlock,$t,$tpl}from' +
        JSON.stringify(rt_spec) +
        ';'
    return [import_line, ...tpl_li, fn_code].join('\n') + '\n'
  }

// Compile Pug source string into a standalone browser ESM DOM patch module
export const domCompile = (
    src,
    filename = 'tpl.pug',
    basedir = '',
    rt_spec = DEFAULT_RT_SPEC,
    param_sig = 'p,s,c,h'
  ) => astToDomCode(pugAstParse(src, filename, basedir), rt_spec, param_sig),
  // Compile a Pug file on disk into a standalone browser ESM DOM patch module
  domCompileFile = (
    file_path,
    basedir = '',
    rt_spec = DEFAULT_RT_SPEC,
    param_sig = 'p,s,c,h'
  ) =>
    astToDomCode(
      pugFileParse(file_path, basedir || dirname(file_path)),
      rt_spec,
      param_sig
    )
