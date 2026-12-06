const SIDE_LI = ['top', 'right', 'bottom', 'left'],
  DROP_PROP = new Set([
    'backdrop-filter',
    'user-select',
    'isolation',
    'overflow-wrap',
    'word-wrap',
    'scrollbar-width'
  ]),
  DROP_SEL_RE = /(?::focus-within\b|::-webkit-)/,
  KEYFRAME_RE = /keyframes$/i,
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
  }

// PostCSS plugin that normalizes inset and strips Web-only CSS for Lynx builds
export default () => ({
  postcssPlugin: 'webc:lynx-css',
  Declaration: (decl) => {
    if (decl.prop === 'inset') return expandInset(decl)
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
