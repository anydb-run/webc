import { optionsNew } from '../rx/_.js'
import { blockPrefix } from './line.js'
import { parseBlocks } from './block.js'
import { MD_DEFAULT } from './const.js'
import { frontParse } from './front.js'
import { blocksToHtml } from './html.js'

export { parseBlocks as parse }

// Skip leading blank lines without stripping the first code block's indentation.
const bodyStart = (src) => {
  const text = src.trimStart(),
    pos = src.length - text.length
  if (!pos || src[pos - 1] === '\n') return text
  const line = src.slice(src.lastIndexOf('\n', pos - 1) + 1)
  return blockPrefix(line) < 0 ? line : text
}

// Inspect the first nonblank line without splitting the rest of the document.
export const mdBrief = (md_text = '') => {
    const { meta, body } = frontParse(md_text),
      text = bodyStart(body.trimEnd())
    if (!text.startsWith('# ')) return ['', text, meta]
    const end = text.indexOf('\n')
    if (end < 0) return [text.slice(2).trim(), '', meta]
    const title = text.slice(2, end).trim()
    return [title, title ? bodyStart(text.slice(end + 1)) : text, meta]
  },
  mdOptions = () =>
    optionsNew(
      (update) => ({
        setBreaks: (breaks) => update({ breaks }),
        setStripH1: (strip_h1) => update({ strip_h1 }),
        setHeadingIds: (heading_ids) => update({ heading_ids }),
        setExtBlank: (ext_blank) => update({ ext_blank }),
        setPrefix: (href_prefix, src_prefix = '') =>
          update({ href_prefix, src_prefix }),
        setHrefResolve: (hrefResolve) => update({ hrefResolve }),
        setMathRender: (mathRender) => update({ mathRender }),
        setMathFont: (font_url) => update({ font_url })
      }),
      MD_DEFAULT
    ),
  toHtml = (md_text = '', opt) => blocksToHtml(parseBlocks(md_text), opt),
  // Capture options before loading the math renderer.
  render = async (md_text = '', opt = MD_DEFAULT) => {
    const parsed = parseBlocks(md_text)
    if (!parsed.has_math || opt.mathRender) return blocksToHtml(parsed, opt)
    const snapshot = { ...opt },
      { default: mathml, mathFontEnsure } = await import('../math/_.js')
    mathFontEnsure(snapshot.font_url)
    snapshot.mathRender = mathml
    return blocksToHtml(parsed, snapshot)
  }

export default render
