import '../Load/_.js'
import { $loadWait } from '../dom/_.js'
import { init } from './_.js'

// A site may be torn down while the login UI is still downloading.
const open = async (signal) => {
    const { authDialog } = await $loadWait(import('../Auth/_.js'), signal)
    if (signal.aborted) return false
    const [pending, close] = authDialog()
    if (signal.aborted) close?.()
    else if (close) signal.addEventListener('abort', close, { once: true })
    return pending
  },
  dialog = () => {
    const ac = new AbortController()
    return [open(ac.signal), () => ac.abort()]
  }

export default () => init(dialog)
