import { dirname, resolve } from 'node:path'
import lynxSvg from './lynxSvg.js'

const SIDE_LI = ['top', 'right', 'bottom', 'left'],
  DISPLAY_MAP = {
    block: 'flex',
    contents: 'flex',
    '-webkit-box': 'flex',
    'inline-flex': 'flex',
    'inline-grid': 'grid',
    'inline-block': 'flex'
  },
  DROP_PROP = new Set([
    'appearance',
    'backdrop-filter',
    'border-collapse',
    'border-spacing',
    'counter-increment',
    'counter-reset',
    'font-variant-numeric',
    'font-variation-settings',
    'isolation',
    'list-style',
    'outline',
    'overflow-wrap',
    'scroll-snap-align',
    'scroll-snap-type',
    'scrollbar-width',
    'text-autospace',
    'text-shadow',
    'user-select',
    'vertical-align',
    'word-wrap'
  ]),
  URL_PROP = new Set(['background', 'mask']),
  URL_IMG_PROP = new Set(['background-image', 'mask-image']),
  REPEAT_SET = new Set(['no-repeat', 'repeat', 'repeat-x', 'repeat-y']),
  ATTACH_SET = new Set(['fixed', 'local', 'scroll']),
  SIZE_KW_SET = new Set(['auto', 'contain', 'cover']),
  DROP_SEL_RE = /(?::focus-within\b|::-webkit-|:has\()/,
  KEYFRAME_RE = /keyframes$/i,
  COLOR_RE = /^(?:#|rgb\(|rgba\(|hsl\(|hsla\(|transparent$|currentcolor$)/i,
  URL_RE = /url\(\s*(['"]?)([^'")]+)\1\s*\)/gi,
  isDropProp = (prop) => prop.startsWith('-webkit-') || DROP_PROP.has(prop),
  isKeyframe = (node) =>
    node.parent?.type === 'atrule' && KEYFRAME_RE.test(node.parent.name),
  // Split space-delimited CSS shorthand tokens while keeping (...) balanced
  splitCssVal = (val) => {
    const out_li = []
    let depth = 0,
      cur = ''
    for (const ch of val.trim()) {
      if (ch === '(') ++depth
      else if (ch === ')') --depth
      if (!depth && /\s/.test(ch)) {
        if (cur) {
          out_li.push(cur)
          cur = ''
        }
      } else cur += ch
    }
    if (cur) out_li.push(cur)
    return out_li
  },
  expandInset = (decl) => {
    const [t, r = t, b = t, l = r] = splitCssVal(decl.value),
      val_li = [t, r, b, l]
    SIDE_LI.forEach((prop, i) => decl.cloneBefore({ prop, value: val_li[i] }))
    decl.remove()
  },
  // Expand background/mask url(...) pos/size repeat shorthands for Lynx
  expandUrlLayer = (decl, prefix) => {
    const token_li = splitCssVal(decl.value),
      rest_li = []
    let img = '',
      repeat = '',
      color = ''
    for (const tok of token_li) {
      if (!img && /^url\(/i.test(tok)) img = tok
      else if (!repeat && REPEAT_SET.has(tok.toLowerCase())) repeat = tok
      else if (ATTACH_SET.has(tok.toLowerCase())) continue
      else if (!color && prefix === 'background' && COLOR_RE.test(tok))
        color = tok
      else rest_li.push(tok)
    }
    if (!img) return
    const [raw_pos = '', raw_size = ''] = rest_li
      .join(' ')
      .split('/')
      .map((s) => s.trim())
    if (color) decl.cloneBefore({ prop: 'background-color', value: color })
    decl.cloneBefore({ prop: prefix + '-image', value: img })
    if (raw_pos)
      decl.cloneBefore({ prop: prefix + '-position', value: raw_pos })
    if (raw_size) {
      const size_li = splitCssVal(raw_size),
        size =
          size_li.length === 1 && !SIZE_KW_SET.has(size_li[0].toLowerCase())
            ? size_li[0] + ' ' + size_li[0]
            : raw_size
      decl.cloneBefore({ prop: prefix + '-size', value: size })
    }
    if (repeat) decl.cloneBefore({ prop: prefix + '-repeat', value: repeat })
    decl.remove()
  },
  rewriteSvgUrl = (decl, svgUri) => {
    const file = decl.source?.input?.file || '',
      base = file ? dirname(file) : process.cwd()
    decl.value = decl.value.replace(URL_RE, (full, _q, raw) => {
      const clean = raw.split(/[?#]/)[0]
      if (
        !clean.endsWith('.svg') ||
        clean.startsWith('data:') ||
        clean.startsWith('http://') ||
        clean.startsWith('https://')
      ) {
        return full
      }
      const png_uri = svgUri(resolve(base, clean))
      return png_uri ? 'url("' + png_uri + '")' : full
    })
  }

// PostCSS plugin normalizing CSS and rasterizing SVGs to PNG for Lynx Clay
export default (svgUri = lynxSvg) => ({
  postcssPlugin: 'webc:lynx-css',
  Declaration: (decl) => {
    if (decl.prop === 'inset') return expandInset(decl)
    if (decl.prop === 'display' && DISPLAY_MAP[decl.value]) {
      decl.value = DISPLAY_MAP[decl.value]
      return
    }
    if (URL_PROP.has(decl.prop) && /url\(/i.test(decl.value)) {
      return expandUrlLayer(decl, decl.prop)
    }
    if (URL_IMG_PROP.has(decl.prop) && decl.value.includes('.svg')) {
      return rewriteSvgUrl(decl, svgUri)
    }
    if (isDropProp(decl.prop)) decl.remove()
  },
  Rule: (rule) => {
    const keep_li = rule.selectors.filter((sel) => !DROP_SEL_RE.test(sel))
    if (!keep_li.length) rule.remove()
    else if (keep_li.length !== rule.selectors.length) rule.selectors = keep_li
  },
  RuleExit: (rule) => {
    if (!rule.nodes.length && !isKeyframe(rule)) rule.remove()
  }
})
