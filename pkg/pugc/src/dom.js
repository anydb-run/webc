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
  slotPatchLine = (si, expr, call_head, el_v, call_mid = '') =>
    'const $$v' +
    si +
    '=' +
    expr +
    ';if($$d[' +
    si +
    ']!==$$v' +
    si +
    ')' +
    call_head +
    '(' +
    el_v +
    call_mid +
    ',$$d[' +
    si +
    ']=$$v' +
    si +
    ');',
  // Emit a nested block factory using $$ internal identifiers so template vars never shadow compiler state
  blockEmit = (ir, tpl_li, id_box, param_sig, is_top = false) => {
    const [html, op_li, decl_li, stmt_li, sub_li] = ir,
      tpl_id = '$$T' + tpl_li.length,
      fn_idx = id_box[0]
    ++id_box[0]

    const fn_id = '$$B' + fn_idx,
      path_var_map = new Map(),
      node_decl_li = [],
      ctrl_decl_li = [],
      un_name_li = [],
      patch_line_li = [],
      nested_fn_li = [],
      nodeVar = (path) => {
        const k = path.join('.')
        let v = path_var_map.get(k)
        if (!v) {
          v = '$$e' + path_var_map.size
          path_var_map.set(k, v)
          node_decl_li.push('const ' + v + '=' + pathExpr(path, '$$r') + ';')
        }
        return v
      }

    tpl_li.push('const ' + tpl_id + '=$tpl(' + JSON.stringify(html) + ');')

    let slot_idx = -1

    for (const op of op_li) {
      const kind = op[0],
        el_v = nodeVar(op[1])

      if (kind === OP_TEXT) {
        patch_line_li.push(
          slotPatchLine(++slot_idx, '(' + op[2] + ')', '$t', el_v)
        )
      } else if (kind === OP_RAW) {
        patch_line_li.push(
          slotPatchLine(++slot_idx, '(' + op[2] + ')', '$h', el_v)
        )
      } else if (kind === OP_ATTR) {
        patch_line_li.push(
          slotPatchLine(
            ++slot_idx,
            '(' + op[3] + ')',
            '$a',
            el_v,
            ',' + JSON.stringify(op[2])
          )
        )
      } else if (kind === OP_CLS) {
        patch_line_li.push(
          slotPatchLine(++slot_idx, '$cls(' + op[2].join(',') + ')', '$c', el_v)
        )
      } else if (kind === OP_IF) {
        const branch_li = op[2],
          ctrl_i = ctrl_decl_li.length,
          up_v = '$$if' + ctrl_i,
          un_v = '$$iu' + ctrl_i,
          br_name_li = [],
          cond_part_li = []

        for (let b = 0; b < branch_li.length; ++b) {
          const [test, sub_id] = branch_li[b],
            [sub_fn_id, sub_code] = blockEmit(
              sub_li[sub_id],
              tpl_li,
              id_box,
              '',
              false
            )
          nested_fn_li.push(sub_code)
          br_name_li.push(sub_fn_id)
          cond_part_li.push(test ? '(' + test + ')?' + b + ':' : String(b))
        }
        if (branch_li.length > 0 && branch_li[branch_li.length - 1][0]) {
          cond_part_li.push('-1')
        }

        ctrl_decl_li.push(
          'const [' +
            up_v +
            ',' +
            un_v +
            ']=$if(' +
            el_v +
            ',[' +
            br_name_li.join(',') +
            ']);'
        )
        un_name_li.push(un_v)
        patch_line_li.push(up_v + '(' + cond_part_li.join('') + ');')
      } else if (kind === OP_EACH) {
        const [, , obj_expr, val_name, key_name, key_expr, sub_id] = op,
          ctrl_i = ctrl_decl_li.length,
          up_v = '$$ea' + ctrl_i,
          un_v = '$$eu' + ctrl_i,
          item_sig = key_name ? val_name + ',' + key_name : val_name,
          [sub_fn_id, sub_code] = blockEmit(
            sub_li[sub_id],
            tpl_li,
            id_box,
            item_sig,
            false
          ),
          key_fn = key_expr ? '(' + item_sig + ')=>(' + key_expr + ')' : 'null'
        nested_fn_li.push(sub_code)
        ctrl_decl_li.push(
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
        un_name_li.push(un_v)
        patch_line_li.push(up_v + '((' + obj_expr + '));')
      }
    }

    const uniq_decl_li = [...new Set(decl_li)],
      outer_param_li = param_sig ? param_sig.split(',').filter(Boolean) : [],
      all_let_li = [...new Set([...outer_param_li, ...uniq_decl_li])],
      let_line =
        all_let_li.length > 0 ? 'let ' + all_let_li.join(',') + ';' : '',
      patch_param_str = outer_param_li.map((_, i) => '$$p' + i).join(','),
      param_assign_str = outer_param_li
        .map((n, i) => n + '=$$p' + i + ';')
        .join(''),
      stmt_code = stmt_li.map((s) => s + ';').join('\n'),
      un_expr = '()=>$rmBlock($$r,[' + un_name_li.join(',') + '])',
      body_line_li = [
        'const ' + fn_id + '=()=>{',
        'const [$$f,$$r]=' + tpl_id + '(),$$d=[];',
        let_line,
        ...node_decl_li,
        ...nested_fn_li,
        ...ctrl_decl_li,
        'const $$u=(' + patch_param_str + ')=>{',
        param_assign_str,
        stmt_code,
        ...patch_line_li,
        '};',
        'return [$$f,$$r,$$u,' + un_expr + '];',
        '};'
      ]

    if (is_top) {
      return [
        fn_id,
        [
          ...body_line_li,
          'export default (' + param_sig + ')=>{',
          'const [$$f,$$r,$$u,$$x]=' + fn_id + '();',
          '$$u(' + param_sig + ');',
          'return [$$f,$$r,$$u,$$x];',
          '};'
        ].join('\n')
      ]
    }
    return [fn_id, body_line_li.join('\n')]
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

// Compile Pug source string or file into a standalone browser ESM DOM patch module
export const domCompile = (
    src,
    filename = 'tpl.pug',
    basedir = '',
    rt_spec = DEFAULT_RT_SPEC,
    param_sig = 'p,s,c,h',
    pug_dirs = [],
    onDep,
    onMissing
  ) =>
    astToDomCode(
      pugAstParse(src, filename, basedir, pug_dirs, onDep, onMissing),
      rt_spec,
      param_sig
    ),
  domCompileFile = (
    file_path,
    basedir = '',
    rt_spec = DEFAULT_RT_SPEC,
    param_sig = 'p,s,c,h',
    pug_dirs = [],
    onDep,
    onMissing
  ) =>
    astToDomCode(
      pugFileParse(
        file_path,
        basedir || dirname(file_path),
        pug_dirs,
        onDep,
        onMissing
      ),
      rt_spec,
      param_sig
    )
