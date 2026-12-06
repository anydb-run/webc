import { parseBlocks } from './block.js'
import { blocksToHtml } from './html.js'
import { frontParse } from './front.js'
import { normNewline, splitLines } from './char.js'

// Parse markdown into AST blocks, frontmatter metadata, and has_math flag
export const parse = (md_text = '') => parseBlocks(md_text),
  // Extract first H1 heading as title and return [title, body_without_h1, meta]
  mdBrief = (md_text = '') => {
    const { meta, body } = frontParse(md_text),
      line_li = splitLines(normNewline(body))
    for (let i = 0; i < line_li.length; ++i) {
      const trimmed = line_li[i].trim()
      if (!trimmed) continue
      if (trimmed.startsWith('# ')) {
        const rest = [...line_li.slice(0, i), ...line_li.slice(i + 1)]
          .join('\n')
          .trim()
        return [trimmed.slice(2).trim(), rest, meta]
      }
      break
    }
    return ['', body.trim(), meta]
  },
  // Synchronously render markdown to HTML and metadata
  toHtml = (md_text = '', opts = {}) =>
    blocksToHtml(parseBlocks(md_text), opts),
  // Render markdown to HTML with automatic lazy import of ui/math only when formulas exist
  render = async (md_text = '', opts = {}) => {
    const parsed = parseBlocks(md_text)
    if (!parsed.has_math) return blocksToHtml(parsed, opts)
    const { default: mathml, mathFontEnsure } = await import('../math/_.js')
    if (opts.ensure_font !== false) mathFontEnsure(opts.font_url || '')
    return blocksToHtml(parsed, {
      ...opts,
      mathRender: opts.mathRender || ((tex, block) => mathml(tex, block))
    })
  }

export default render
