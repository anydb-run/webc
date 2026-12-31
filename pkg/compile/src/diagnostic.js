import { ERR_NT_SYNTAX } from './const.js'
import { isArr } from './type.js'

// Only expected tool errors have a short diagnostic. Keep unexpected stacks intact.
export default (err) => {
  if (err?.code === ERR_NT_SYNTAX) return err.message
  if (isArr(err) && typeof err[0] === 'number') return err.slice(1).join(': ')
}
