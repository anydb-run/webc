import { parseBlocks } from './block.js'
import { normNewline, splitLines } from './char.js'
import { MD_MATH_RENDER } from './const.js'
import { frontParse } from './front.js'
import { blocksToHtml } from './html.js'
import { mdConf } from './url.js'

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
  // Synchronously render markdown to HTML and metadata with [[MD_XXX, val]] config array
  toHtml = (md_text = '', conf_li = []) =>
    blocksToHtml(parseBlocks(md_text), conf_li),
  // Render markdown to HTML with automatic lazy import of ui/math only when formulas exist
  render = async (md_text = '', conf_li = []) => {
    const parsed = parseBlocks(md_text)
    if (!parsed.has_math) return blocksToHtml(parsed, conf_li)
    const { ensure_font, font_url, mathRender } = mdConf(conf_li),
      { default: mathml, mathFontEnsure } = await import('../math/_.js')
    if (ensure_font) mathFontEnsure(font_url)
    return blocksToHtml(
      parsed,
      mathRender
        ? conf_li
        : [...conf_li, [MD_MATH_RENDER, (tex, block) => mathml(tex, block)]]
    )
  }

export default render
