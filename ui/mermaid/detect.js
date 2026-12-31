import { asciiWord, nextLine, skipWs } from '../scan/_.js'

export const headerEnd = (src, i) => {
    const end = asciiWord(src, i, 'flowchart')
    return end < 0 ? asciiWord(src, i, 'graph') : end
  },
  isFlowchart = (src = '') => {
    let pos = 0
    const len = src.length
    while (pos < len) {
      const [end, next] = nextLine(src, pos),
        i = skipWs(src, pos)
      pos = next
      if (i >= end) continue
      if (src.charCodeAt(i) === 37 && src.charCodeAt(i + 1) === 37) continue
      return headerEnd(src, i) >= 0
    }
    return false
  }
