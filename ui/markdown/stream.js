import { parseBlocks } from './block.js'

// Incremental streaming markdown parser returning [parsed_state, push(chunk)]
export const streamParse = (buf = '') => {
  const push = (chunk = '') => {
    buf += chunk
    return [parseBlocks(buf), push]
  }
  return push()
}
