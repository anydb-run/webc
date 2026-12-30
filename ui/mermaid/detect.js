import { asciiWord, nextLine, skipWs } from '../scan/_.js'

export const isFlowchart = (src = '') => {
  let pos = 0
  const len = src.length
  while (pos < len) {
    const [end, next] = nextLine(src, pos),
      i = skipWs(src, pos)
    pos = next
    if (i >= end) continue
    if (src.charCodeAt(i) === 37 && src.charCodeAt(i + 1) === 37) continue
    return (
      asciiWord(src, i, 'flowchart') >= 0 || asciiWord(src, i, 'graph') >= 0
    )
  }
  return false
}
