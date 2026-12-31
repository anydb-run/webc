import { readFileSync } from 'node:fs'
import { errText } from '@i18n.site/nt/error.js'
import ntLoad from '@i18n.site/nt/load.js'
import { ERR_NT_SYNTAX } from './const.js'
import { isArr } from './type.js'

// Keep file I/O outside the parser's error boundary.
export default (path, text = readFileSync(path, 'utf8')) => {
  try {
    return ntLoad(text)
  } catch (cause) {
    if (!isArr(cause)) throw cause
    const err = new SyntaxError(path + ':' + errText(cause), { cause })
    err.code = ERR_NT_SYNTAX
    throw err
  }
}
