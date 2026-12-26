// Accept the site's WGSL subset. Keep word boundaries, swizzles, entry points,
// attributes, and compound operators intact. No decoder ships to the browser.
const COMMENT = /\/\/[^\n]*/g,
  TOK =
    /@\w+|"(?:\\.|[^"])*"|0[xX][0-9a-fA-F]+[iuhf]?|\d+\.\d*(?:[eE][+-]?\d+)?[fh]?|\.\d+(?:[eE][+-]?\d+)?[fh]?|\d+(?:[eE][+-]?\d+)?[fiuh]?|[A-Za-z_]\w*|==|!=|<=|>=|&&|\|\||<<|>>|->|\+=|-=|\*=|\/=|%=|&=|\|=|\^=|[^\s]/g,
  IS_IDENT = /^[A-Za-z_]\w*$/,
  IS_FLOAT = /^(?:\d+\.\d*|\.\d+|\d+[eE][+-]?\d+|\d+[fh])/,
  WORD = /[\w.]/,
  PAIR_OP = new Set([
    '//',
    '/*',
    '++',
    '--',
    '==',
    '!=',
    '<=',
    '>=',
    '&&',
    '||',
    '<<',
    '>>',
    '+=',
    '-=',
    '*=',
    '/=',
    '%=',
    '&=',
    '|=',
    '^=',
    '->'
  ]),
  IS_ZERO_VEC = /^vec[234][fiu]$/,
  IS_ZERO_LIT = /^(?:0\.?|0[fiu])$/,
  SWIZZLE = /^(?:[xyzw]{1,4}|[rgba]{1,4})$/,
  ENTRY = /^(?:vertex|fragment|flatVertex|flatFragment|compute)$/,
  KEYWORD = new Set([
    'alias',
    'array',
    'as',
    'bool',
    'break',
    'case',
    'const',
    'const_assert',
    'continue',
    'continuing',
    'default',
    'diagnostic',
    'discard',
    'do',
    'else',
    'enable',
    'f16',
    'f32',
    'false',
    'fn',
    'for',
    'get',
    'i32',
    'if',
    'in',
    'is',
    'let',
    'loop',
    'mat2x2',
    'mat2x3',
    'mat2x4',
    'mat3x2',
    'mat3x3',
    'mat3x4',
    'mat4x2',
    'mat4x3',
    'mat4x4',
    'mod',
    'mut',
    'new',
    'nil',
    'of',
    'override',
    'ptr',
    'pub',
    'ref',
    'requires',
    'return',
    'sampler',
    'sampler_comparison',
    'self',
    'set',
    'std',
    'struct',
    'switch',
    'try',
    'type',
    'use',
    'texture_1d',
    'texture_2d',
    'texture_2d_array',
    'texture_3d',
    'texture_cube',
    'texture_cube_array',
    'texture_depth_2d',
    'texture_multisampled_2d',
    'true',
    'u32',
    'var',
    'vec2',
    'vec2f',
    'vec2i',
    'vec2u',
    'vec3',
    'vec3f',
    'vec3i',
    'vec3u',
    'vec4',
    'vec4f',
    'vec4i',
    'vec4u',
    'while'
  ]),
  GLOBAL_LETTERS = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',
  FIELD_LETTERS = 'cdefhijklmnopqstuvABCDEFGHIJKLMNOPQRSTUVWXYZ',
  TAIL = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_',
  f32_buf = new Float32Array(1),
  f32 = (s) => {
    f32_buf[0] = Number(s)
    return f32_buf[0]
  },
  keyMake = (id, first = GLOBAL_LETTERS) => {
    const f_len = first.length,
      t_len = TAIL.length
    if (id < f_len) return first[id]
    let n = id - f_len
    const head = first[Math.floor(n / t_len) % f_len]
    if (n < f_len * t_len) return head + TAIL[n % t_len]
    n -= f_len * t_len
    return (
      first[Math.floor(n / (t_len * t_len)) % f_len] +
      TAIL[Math.floor(n / t_len) % t_len] +
      TAIL[n % t_len]
    )
  },
  shortFloat = (tok) => {
    const suffix = /[fh]$/.test(tok) ? tok.at(-1) : ''
    const raw = suffix ? tok.slice(0, -1) : tok
    const target = f32(raw)
    if (!Number.isFinite(target)) return tok
    const cand_li = [raw]
    // Canonical decimal trimming
    let trimmed = raw
    if (trimmed.includes('.') && !/[eE]/.test(trimmed)) {
      trimmed = trimmed.replace(/0+$/, '')
      if (trimmed.startsWith('0.') && trimmed.length > 2)
        trimmed = trimmed.slice(1)
      cand_li.push(trimmed)
      // Trailing dot without fractional digits: 1.0 -> 1.
      if (trimmed === '.0' || trimmed === '.') cand_li.push('0.')
    }
    // Scientific notation candidates from trimmed float
    if (target === 0) {
      cand_li.push('0.')
    } else {
      for (let p = 0; p <= 7; ++p) {
        const exp = target.toExponential(p)
        const m = exp.match(/^(-?)(\d)(?:\.(\d+))?e([+-]?)0*(\d+)$/i)
        if (!m) continue
        const [, sign, lead, frac = '', e_sign, e_num] = m
        const f_trim = frac.replace(/0+$/, '')
        const e_str = e_sign === '-' ? 'e-' + e_num : 'e' + e_num
        cand_li.push(sign + lead + (f_trim ? '.' + f_trim : '') + e_str)
        // Integer mantissa scientific notation: 0.0004 -> 4e-4
        if (f_trim) {
          const digits = lead + f_trim
          const pow =
            (e_sign === '-' ? -Number(e_num) : Number(e_num)) - f_trim.length
          cand_li.push(sign + digits + 'e' + pow)
          if (pow >= 0 && pow <= 4)
            cand_li.push(sign + digits + '0'.repeat(pow) + '.')
          if (pow < 0 && pow >= -4 && digits.length + pow <= 0) {
            cand_li.push(sign + '.' + '0'.repeat(-pow - digits.length) + digits)
          }
        } else if (e_sign === '-' && Number(e_num) <= 3) {
          cand_li.push(sign + '.' + '0'.repeat(Number(e_num) - 1) + lead)
        } else if (e_sign !== '-' && Number(e_num) <= 4) {
          cand_li.push(sign + lead + '0'.repeat(Number(e_num)) + '.')
        }
        // Standard fixed decimal for moderate magnitudes (e.g. 6.2831855)
        const num = Number(exp)
        if (Math.abs(num) >= 1e-4 && Math.abs(num) < 1e6) {
          let s = String(num)
          if (!/[eE]/.test(s)) {
            if (!s.includes('.')) s += '.'
            if (s.startsWith('0.') && s.length > 2) s = s.slice(1)
            cand_li.push(s)
          }
        }
      }
    }
    let best = raw
    for (const c of cand_li) {
      if (!c) continue
      // Ensure WGSL treats it as a float literal (must contain '.' or 'e'/'E')
      const normalized = /[eE.]/.test(c) ? c : c + '.'
      if (f32(normalized) !== target) continue
      if (normalized.length < best.length) best = normalized
    }
    return best + suffix
  },
  // Find matching closing delimiter index for '(', '{', '['
  matchClose = (tok_li, open_i) => {
    const open = tok_li[open_i],
      close = open === '{' ? '}' : open === '(' ? ')' : ']'
    let depth = 1
    for (let i = open_i + 1; i < tok_li.length; ++i) {
      if (tok_li[i] === open) ++depth
      else if (tok_li[i] === close && !--depth) return i
    }
    return -1
  },
  joinTokens = (tok_li) => {
    let out = ''
    for (let i = 0; i < tok_li.length; ++i) {
      const cur = tok_li[i],
        nxt = tok_li[i + 1]
      out += cur
      if (!nxt) continue
      const left = cur.at(-1),
        right = nxt[0],
        dot_member = cur === '.' || nxt === '.'
      if (
        (WORD.test(left) && WORD.test(right) && !dot_member) ||
        PAIR_OP.has(left + right)
      )
        out += ' '
    }
    return out
  }

// 1. Tokenize, strip trailing commas before ')' / '}', shorten floats, fold vecNf(0.) -> vecNf().
const normalizeTokens = (source) => {
  const clean = source.replaceAll(COMMENT, '').trim()
  if (clean.includes('/*')) throw new Error('Use line comments in WGSL')
  const raw_li = clean.match(TOK) ?? []
  const tok_li = []
  for (let i = 0; i < raw_li.length; ++i) {
    let t = raw_li[i]
    if (IS_FLOAT.test(t)) t = shortFloat(t)
    tok_li.push(t)
  }
  const out = []
  for (let i = 0; i < tok_li.length; ++i) {
    const t = tok_li[i],
      nxt = tok_li[i + 1]
    // Drop trailing commas before '}' or ')'
    if (t === ',' && (nxt === '}' || nxt === ')')) continue
    // Fold all-zero vecN[fiu](0., ...) -> vecN[fiu]()
    if (IS_ZERO_VEC.test(t) && tok_li[i + 1] === '(') {
      const end = matchClose(tok_li, i + 1)
      if (end > i + 2) {
        let all_zero = true
        for (let j = i + 2; j < end; ++j) {
          const arg = tok_li[j]
          if (arg !== ',' && !IS_ZERO_LIT.test(arg)) {
            all_zero = false
            break
          }
        }
        if (all_zero) {
          out.push(t, '(', ')')
          i = end
          continue
        }
      }
    }
    out.push(t)
  }
  return out
}

// Walk backwards across preceding @attributes to locate function start and entry-point status.
const entrySpanStart = (tok_li, fn_idx) => {
  let start = fn_idx,
    is_entry = ENTRY.test(tok_li[fn_idx + 1] ?? '')
  while (start > 0) {
    let prev = start - 1
    if (tok_li[prev] === ')') {
      let p_depth = 1
      while (prev > 0 && p_depth > 0) {
        --prev
        if (tok_li[prev] === ')') ++p_depth
        else if (tok_li[prev] === '(') --p_depth
      }
      if (prev > 0 && tok_li[prev - 1]?.startsWith('@')) {
        if (
          tok_li[prev - 1] === '@vertex' ||
          tok_li[prev - 1] === '@fragment' ||
          tok_li[prev - 1] === '@compute'
        )
          is_entry = true
        start = prev - 1
        continue
      }
    } else if (tok_li[prev]?.startsWith('@')) {
      if (
        tok_li[prev] === '@vertex' ||
        tok_li[prev] === '@fragment' ||
        tok_li[prev] === '@compute'
      )
        is_entry = true
      start = prev
      continue
    }
    break
  }
  return [start, is_entry]
}

// 2. Drop unused module-level consts and inline simple literal/vec consts when profitable.
const inlineConsts = (tok_li) => {
  const const_li = []
  let depth = 0
  for (let i = 0; i < tok_li.length; ++i) {
    const t = tok_li[i]
    if (t === '{') ++depth
    else if (t === '}') --depth
    else if (
      depth === 0 &&
      t === 'const' &&
      IS_IDENT.test(tok_li[i + 1] ?? '') &&
      tok_li[i + 2] === '='
    ) {
      let semi = i + 3
      while (semi < tok_li.length && tok_li[semi] !== ';') ++semi
      if (semi >= tok_li.length) continue
      const expr = tok_li.slice(i + 3, semi)
      // Safe atomic expressions: single literal (with optional unary '-'), or vecNf/u/i(...) of simple atoms
      const isSimpleAtom =
        (expr.length === 1 &&
          (IS_FLOAT.test(expr[0]) || /^\d+[ui]?$/.test(expr[0]))) ||
        (expr.length === 2 &&
          expr[0] === '-' &&
          (IS_FLOAT.test(expr[1]) || /^\d+[ui]?$/.test(expr[1])))
      const isSimpleVec =
        expr.length >= 3 &&
        /^vec[234][fiu]$/.test(expr[0]) &&
        expr[1] === '(' &&
        expr.at(-1) === ')' &&
        expr
          .slice(2, -1)
          .every(
            (x) =>
              x === ',' || x === '-' || IS_FLOAT.test(x) || /^\d+[ui]?$/.test(x)
          )
      if (isSimpleAtom || isSimpleVec) {
        const_li.push({ name: tok_li[i + 1], start: i, end: semi, expr })
      }
      i = semi
    }
  }
  if (!const_li.length) return tok_li
  const drop_ranges = []
  const replace_map = new Map()
  for (const c of const_li) {
    let uses = 0
    for (let i = 0; i < tok_li.length; ++i) {
      if (i >= c.start && i <= c.end) continue
      if (tok_li[i] === c.name && tok_li[i - 1] !== '.') ++uses
    }
    const val_len = joinTokens(c.expr).length
    if (uses === 0 || val_len + 9 + uses >= uses * val_len) {
      drop_ranges.push([c.start, c.end])
      if (uses > 0) replace_map.set(c.name, c.expr)
    }
  }
  if (!drop_ranges.length) return tok_li
  const out = []
  let r_idx = 0
  for (let i = 0; i < tok_li.length; ++i) {
    const r = drop_ranges[r_idx]
    if (r && i === r[0]) {
      i = r[1]
      ++r_idx
      continue
    }
    const t = tok_li[i]
    if (replace_map.has(t) && tok_li[i - 1] !== '.') {
      const expr = replace_map.get(t)
      // Wrap negative literals in parens only when needed by preceding operand
      const prev = out.at(-1)
      if (expr[0] === '-' && prev && /[)\w.]/.test(prev.at(-1))) {
        out.push('(', ...expr, ')')
      } else {
        out.push(...expr)
      }
    } else {
      out.push(t)
    }
  }
  return out
}

// 2b. Iteratively drop unused non-entry top-level functions when entry points exist.
const stripDeadFns = (tok_li) => {
  let cur = tok_li
  for (;;) {
    const fn_li = []
    let depth = 0,
      has_entry = false
    for (let i = 0; i < cur.length; ++i) {
      const t = cur[i]
      if (t === '{') ++depth
      else if (t === '}') --depth
      else if (depth === 0 && t === 'fn' && IS_IDENT.test(cur[i + 1] ?? '')) {
        const name = cur[i + 1],
          lp = cur.indexOf('(', i + 2),
          rp = lp > 0 ? matchClose(cur, lp) : -1,
          lb = rp > 0 ? cur.indexOf('{', rp + 1) : -1,
          rb = lb > 0 ? matchClose(cur, lb) : -1
        if (rb < 0) continue
        const [start, is_entry] = entrySpanStart(cur, i)
        if (is_entry) has_entry = true
        else fn_li.push({ name, start, end: rb })
        i = rb
      }
    }
    if (!has_entry || !fn_li.length) return cur
    const drop_li = []
    for (const f of fn_li) {
      let used = false
      for (let i = 0; i < cur.length; ++i) {
        if (i >= f.start && i <= f.end) continue
        if (cur[i] === f.name && cur[i - 1] !== '.') {
          used = true
          break
        }
      }
      if (!used) drop_li.push([f.start, f.end])
    }
    if (!drop_li.length) return cur
    drop_li.sort((a, b) => a[0] - b[0])
    const next = []
    let r_idx = 0
    for (let i = 0; i < cur.length; ++i) {
      const r = drop_li[r_idx]
      if (r && i === r[0]) {
        i = r[1]
        ++r_idx
        continue
      }
      next.push(cur[i])
    }
    cur = next
  }
}

// 3. Scope-aware renaming: struct fields, module globals, and per-function locals.
const renameScopes = (tok_li, opt = {}) => {
  const {
    renameFields = true,
    scopeLocals = true,
    letters = GLOBAL_LETTERS
  } = opt
  const out = tok_li.slice()
  const freq = new Map()
  const builtins = new Set()
  const attrs = new Set()

  // Record attribute names like @builtin(position)
  for (let i = 0; i < out.length; ++i) {
    const t = out[i]
    if (t.startsWith('@')) {
      attrs.add(t.slice(1))
      if (out[i + 1] === '(') {
        const end = matchClose(out, i + 1)
        for (let j = i + 2; j < end; ++j) {
          if (IS_IDENT.test(out[j])) attrs.add(out[j])
        }
      }
    }
    if (IS_IDENT.test(t) && out[i - 1] !== '.') {
      freq.set(t, (freq.get(t) ?? 0) + 1)
    }
  }

  // Collect module-level declarations and function bodies
  const mod_decls = new Set()
  const mod_fns = new Set()
  const mod_aliases = new Set()
  const mod_structs = new Set()
  const entry_fns = new Set()
  const struct_fields = new Set()
  const fn_list = []

  let depth = 0
  for (let i = 0; i < out.length; ++i) {
    const t = out[i]
    if (t === '{') ++depth
    else if (t === '}') --depth
    else if (depth === 0) {
      if (t === 'struct' && IS_IDENT.test(out[i + 1] ?? '')) {
        mod_structs.add(out[i + 1])
        mod_decls.add(out[i + 1])
        const brace = out.indexOf('{', i + 2)
        if (brace > 0) {
          const end = matchClose(out, brace)
          for (let j = brace + 1; j < end; ++j) {
            if (IS_IDENT.test(out[j]) && out[j + 1] === ':') {
              if (!SWIZZLE.test(out[j]) && !attrs.has(out[j]))
                struct_fields.add(out[j])
            }
          }
          i = end
        }
      } else if (t === 'fn' && IS_IDENT.test(out[i + 1] ?? '')) {
        const fname = out[i + 1]
        const [, is_entry] = entrySpanStart(out, i)
        if (is_entry) entry_fns.add(fname)
        mod_fns.add(fname)
        mod_decls.add(fname)
        const lp = out.indexOf('(', i + 2)
        const rp = lp > 0 ? matchClose(out, lp) : -1
        const lb = rp > 0 ? out.indexOf('{', rp + 1) : -1
        const rb = lb > 0 ? matchClose(out, lb) : -1
        if (rb > 0) {
          fn_list.push({ name: fname, lp, rp, lb, rb })
          i = rb
        }
      } else if (
        (t === 'const' || t === 'override' || t === 'alias') &&
        IS_IDENT.test(out[i + 1] ?? '')
      ) {
        mod_decls.add(out[i + 1])
        if (t === 'alias') mod_aliases.add(out[i + 1])
      } else if (t === 'var') {
        let j = i + 1
        if (out[j] === '<') {
          while (j < out.length && out[j] !== '>') ++j
          ++j
        }
        if (IS_IDENT.test(out[j] ?? '')) mod_decls.add(out[j])
      }
    }
  }

  // Calls to identifiers not declared as module fn, type alias, or struct are built-ins.
  for (let i = 0; i < out.length; ++i) {
    if (IS_IDENT.test(out[i]) && out[i + 1] === '(' && out[i - 1] !== '.') {
      if (
        !mod_fns.has(out[i]) &&
        !mod_aliases.has(out[i]) &&
        !mod_structs.has(out[i])
      )
        builtins.add(out[i])
    }
  }

  // Keep set for module-level names
  const reserved_global = new Set([
    ...KEYWORD,
    ...builtins,
    ...attrs,
    ...entry_fns
  ])
  for (const name of mod_decls) {
    if (ENTRY.test(name)) reserved_global.add(name)
  }

  // Rename module-level declarations globally (excluding entry points / builtins)
  const mod_rename = new Map()
  const used_global_keys = new Set([...reserved_global])
  // Keep identifiers used globally that aren't renamed
  for (const [name] of freq) {
    if (!mod_decls.has(name)) used_global_keys.add(name)
  }
  const mod_sorted = [...mod_decls]
    .filter((n) => !reserved_global.has(n))
    .sort((a, b) => (freq.get(b) ?? 0) - (freq.get(a) ?? 0))

  // Wait: if a global name collides with a local name inside a function, the local would shadow it.
  // With scopeLocals, we rename globals FIRST avoiding builtins/keywords/unrenamed identifiers,
  // and each function renames its locals avoiding the renamed globals ACTUALLY USED in that function!
  let gid = 0
  for (const name of mod_sorted) {
    while (used_global_keys.has(keyMake(gid, letters))) ++gid
    const key = keyMake(gid, letters)
    mod_rename.set(name, key)
    used_global_keys.add(key)
    ++gid
  }

  // Rename struct fields safely (44 non-swizzle single chars)
  const field_rename = new Map()
  if (renameFields && struct_fields.size) {
    const field_freq = new Map()
    for (let i = 0; i < out.length; ++i) {
      const t = out[i]
      if (struct_fields.has(t) && (out[i - 1] === '.' || out[i + 1] === ':')) {
        field_freq.set(t, (field_freq.get(t) ?? 0) + 1)
      }
    }
    const f_sorted = [...struct_fields].sort(
      (a, b) => (field_freq.get(b) ?? 0) - (field_freq.get(a) ?? 0)
    )
    let fid = 0
    for (const f of f_sorted) {
      const key = keyMake(fid, FIELD_LETTERS)
      field_rename.set(f, key)
      ++fid
    }
  }

  // Apply struct field renames ONLY at member access (.field) and struct declaration (field:)
  if (field_rename.size) {
    let d = 0
    let in_struct = false
    for (let i = 0; i < out.length; ++i) {
      const t = out[i]
      if (d === 0 && t === 'struct') in_struct = true
      if (t === '{') ++d
      else if (t === '}') {
        --d
        if (d === 0) in_struct = false
      }
      if (field_rename.has(t)) {
        if (
          out[i - 1] === '.' ||
          (in_struct && d === 1 && out[i + 1] === ':')
        ) {
          out[i] = field_rename.get(t)
        }
      }
    }
  }

  // Apply per-function local renames (or global local renames if !scopeLocals)
  if (scopeLocals) {
    for (const f of fn_list) {
      const locals = new Set()
      // Parameters
      for (let j = f.lp + 1; j < f.rp; ++j) {
        if (IS_IDENT.test(out[j]) && out[j + 1] === ':' && !attrs.has(out[j])) {
          locals.add(out[j])
        }
      }
      // Body let/var/const declarations
      for (let j = f.lb + 1; j < f.rb; ++j) {
        const t = out[j]
        if (t === 'let' || t === 'var' || t === 'const') {
          let k = j + 1
          if (t === 'var' && out[k] === '<') {
            while (k < f.rb && out[k] !== '>') ++k
            ++k
          }
          if (IS_IDENT.test(out[k] ?? '') && !KEYWORD.has(out[k])) {
            locals.add(out[k])
          }
        }
      }
      // Compute frequency of locals inside this function and identifiers that must be avoided
      const lfreq = new Map()
      const avoid = new Set([...KEYWORD, ...builtins, ...attrs])
      for (let j = f.lp + 1; j <= f.rb; ++j) {
        const t = out[j]
        if (!IS_IDENT.test(t) || out[j - 1] === '.') continue
        if (locals.has(t)) {
          // Do not rename a local if it's ALSO called as a function (builtin collision in same scope)
          if (out[j + 1] === '(') {
            locals.delete(t)
            avoid.add(t)
          } else {
            lfreq.set(t, (lfreq.get(t) ?? 0) + 1)
          }
        } else if (mod_rename.has(t)) {
          avoid.add(mod_rename.get(t))
        } else {
          avoid.add(t)
        }
      }
      const lmap = new Map()
      const l_sorted = [...locals].sort(
        (a, b) => (lfreq.get(b) ?? 0) - (lfreq.get(a) ?? 0)
      )
      let lid = 0
      for (const name of l_sorted) {
        while (avoid.has(keyMake(lid, letters))) ++lid
        const key = keyMake(lid, letters)
        lmap.set(name, key)
        avoid.add(key)
        ++lid
      }
      // Apply local and global renames in a single pass to prevent double-rewriting.
      for (let j = f.lp + 1; j <= f.rb; ++j) {
        const t = out[j]
        if (out[j - 1] === '.') continue
        const in_ret = j > f.rp && j < f.lb
        if (!in_ret && lmap.has(t)) out[j] = lmap.get(t)
        else if ((in_ret || !locals.has(t)) && mod_rename.has(t))
          out[j] = mod_rename.get(t)
      }
      // Also rename the function name itself (just outside lp..rb)
      if (mod_rename.has(f.name)) out[f.lp - 1] = mod_rename.get(f.name)
    }
    // Apply module-level renames outside all function ranges and struct field names.
    const in_fn = new Uint8Array(out.length)
    for (const f of fn_list) {
      in_fn.fill(1, f.lp - 1, f.rb + 1)
    }
    let sd = 0,
      in_struct = false
    for (let i = 0; i < out.length; ++i) {
      const t = out[i]
      if (sd === 0 && t === 'struct') in_struct = true
      if (t === '{') ++sd
      else if (t === '}') {
        --sd
        if (sd === 0) in_struct = false
      }
      if (in_fn[i]) continue
      if (in_struct && sd === 1 && out[i + 1] === ':') continue
      if (mod_rename.has(t) && out[i - 1] !== '.') out[i] = mod_rename.get(t)
    }
  } else {
    for (let i = 0; i < out.length; ++i) {
      const t = out[i]
      if (mod_rename.has(t) && out[i - 1] !== '.') out[i] = mod_rename.get(t)
    }
  }
  return out
}

// 4. Emit short type aliases and scalar smoothstep helper when strictly shorter.
const foldCommon = (tok_li, opt = {}) => {
  if (opt.aliases === false) return tok_li
  const used = new Set()
  const count = new Map()
  for (let i = 0; i < tok_li.length; ++i) {
    const t = tok_li[i]
    if (IS_IDENT.test(t)) {
      used.add(t)
      count.set(t, (count.get(t) ?? 0) + 1)
    }
  }
  const allocSynth = (base) => {
    let key = base,
      n = 0
    while (used.has(key) || KEYWORD.has(key)) key = base + ++n
    used.add(key)
    return key
  }
  const prefix = []
  const replace = new Map()
  const f32_n = count.get('f32') ?? 0
  let f32_key = 'f32'
  // alias X=f32; (12 chars) saves 2n bytes once f32 appears >= 8 times
  if (f32_n >= 8) {
    f32_key = allocSynth('_f')
    prefix.push('alias', f32_key, '=', 'f32', ';')
    replace.set('f32', f32_key)
  }
  for (const name of ['vec2f', 'vec3f', 'vec4f']) {
    const n = count.get(name) ?? 0
    // alias X=vecNf; (14 chars) saves (name.length - 1) * n = 4n bytes
    if (n >= 5) {
      const key = allocSynth('_v' + name[3])
      prefix.push('alias', key, '=', name, ';')
      replace.set(name, key)
    }
  }
  let smooth_key = ''
  const scalar_smooth = new Set()
  if (opt.smoothstep !== false) {
    // Wrap only scalar call sites so mixed scalar/vector shaders still benefit.
    for (let i = 0; i < tok_li.length; ++i) {
      if (tok_li[i] === 'smoothstep' && tok_li[i + 1] === '(') {
        const end = matchClose(tok_li, i + 1)
        let d = 0,
          is_vec = false
        for (let j = i + 2; j < end; ++j) {
          const x = tok_li[j]
          if (x === '(') ++d
          else if (x === ')') --d
          else if (
            d === 0 &&
            (/^vec[234]/.test(x) ||
              (tok_li[j - 1] === '.' &&
                /^(?:[xyzw]{2,4}|[rgba]{2,4})$/.test(x)))
          ) {
            is_vec = true
            break
          }
        }
        if (!is_vec) scalar_smooth.add(i)
      }
    }
  }
  // fn X(a:f32,b:f32,c:f32)->f32{return smoothstep(a,b,c);} saves 9n bytes per scalar site
  if (scalar_smooth.size >= 8) {
    smooth_key = allocSynth('_ss')
    prefix.push(
      'fn',
      smooth_key,
      '(',
      'a',
      ':',
      f32_key,
      ',',
      'b',
      ':',
      f32_key,
      ',',
      'c',
      ':',
      f32_key,
      ')',
      '->',
      f32_key,
      '{',
      'return',
      'smoothstep',
      '(',
      'a',
      ',',
      'b',
      ',',
      'c',
      ')',
      ';',
      '}'
    )
  }
  if (!prefix.length) return tok_li
  const out = [...prefix]
  for (let i = 0; i < tok_li.length; ++i) {
    const t = tok_li[i]
    if (smooth_key && scalar_smooth.has(i)) out.push(smooth_key)
    else if (replace.has(t) && tok_li[i - 1] !== '.') out.push(replace.get(t))
    else out.push(t)
  }
  return out
}

export const packWith = (source, opt = {}) => {
  let tok_li = normalizeTokens(source)
  if (opt.stripDeadFns !== false) tok_li = stripDeadFns(tok_li)
  if (opt.inlineConsts !== false) tok_li = inlineConsts(tok_li)
  tok_li = foldCommon(tok_li, opt)
  tok_li = renameScopes(tok_li, opt)
  return joinTokens(tok_li)
}

export default (source) => packWith(source)
