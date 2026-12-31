import {
  blockPrefix,
  parseFenceOpen,
  isFenceClose
} from '../../../../ui/markdown/line.js'
import { parseRefDef, stripQuotePrefix } from '../../../../ui/markdown/block.js'
import { frontParse } from '../../../../ui/markdown/front.js'
import {
  linkScan,
  referenceLabel,
  skipCode
} from '../../../../ui/markdown/span.js'

// Preserve source formatting and examples, replacing only link destinations.
const EMPTY_REF = new Map(),
  rewrite = (line, pos, resolve, image_ref) => {
    const scan = linkScan(line, EMPTY_REF)
    let text = '',
      start = 0
    for (let i = pos; i < line.length; ++i) {
      if (line[i] === '\\') {
        ++i
        continue
      }
      if (line[i] === '`') {
        i = skipCode(line, i, line.charCodeAt(i))
        continue
      }
      if (line[i] !== '[') continue
      const dest = scan(i),
        image = line[i - 1] === '!'
      if (!dest) {
        if (image) {
          const [end, key] = referenceLabel(line, i)
          image_ref.add(key)
          i = end - 1
        }
        continue
      }
      const [end, url, , label] = dest,
        offset = line.indexOf(url, i + label.length + 3)
      if (!image && label.includes('![')) {
        text += line.slice(start, i + 1) + rewrite(label, 0, resolve, image_ref)
        start = i + 1 + label.length
      }
      text += line.slice(start, offset) + resolve(url, image, true)
      start = offset + url.length
      i = end - 1
    }
    return text + line.slice(start)
  }

export default (raw, resolve) => {
  const { body } = frontParse(raw)
  if (!body.includes('[')) return body
  const line_li = body.split('\n'),
    image_ref = new Set(),
    def_li = []
  let fence
  for (const [i, line] of line_li.entries()) {
    let block = line,
      depth = 0,
      pos = blockPrefix(block)
    while (block[pos] === '>' && (!fence || depth < fence.depth)) {
      block = stripQuotePrefix(block, pos)
      pos = blockPrefix(block)
      ++depth
    }
    if (fence) {
      if (depth < fence.depth) fence = null
      else {
        if (depth === fence.depth && isFenceClose(block, fence.cc, fence.len))
          fence = null
        continue
      }
    }
    fence = pos < 0 ? null : parseFenceOpen(block, pos)
    if (fence) fence.depth = depth
    else if (pos >= 0 && block.includes('[')) {
      const ref = parseRefDef(block, pos),
        start = line.length - block.length + pos
      if (ref) def_li.push([i, start, ref])
      else line_li[i] = rewrite(line, start, resolve, image_ref)
    }
  }
  // Definitions may precede their image references.
  for (const [i, pos, { label, url }] of def_li) {
    const line = line_li[i],
      start = line.indexOf(url, line.indexOf(']:', pos) + 2)
    line_li[i] =
      line.slice(0, start) +
      resolve(url, image_ref.has(label), true) +
      line.slice(start + url.length)
  }
  return line_li.join('\n')
}
