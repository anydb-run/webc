import { parseBlocks } from './block.js'

// Incremental streaming markdown parser returning [parsed_state, push(chunk)]
export const streamParse = (initial = '') => {
  let buf = String(initial ?? '')
  const makePush = () => {
    const parsed = parseBlocks(buf),
      push = (chunk = '') => {
        buf += String(chunk)
        return makePush()
      }
    return [parsed, push]
  }
  return makePush()
}
