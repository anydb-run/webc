import { lazySlot } from '../../lazyMount/_.js'
import preload from '../../preload/_.js'

const [loadInput, cachedInput] = preload(
    async () => (await import('../../Input/_.js')).default
  ),
  [loadPwd, cachedPwd] = preload(
    async () => (await import('../../InputPassword/_.js')).default
  ),
  [loadCode, cachedCode] = preload(
    async () => (await import('../../InputCode/_.js')).init
  )

export { loadCode }

// Load only the field components required by the active auth step.
export default (
  body,
  un_li,
  ch_load,
  need_name,
  need_pwd,
  need_code,
  mount
) => {
  const ch_fn = ch_load(),
    is_ch_sync = typeof ch_fn === 'function',
    input_fn = cachedInput(),
    pwd_fn = cachedPwd(),
    code_fn = cachedCode()
  if (
    is_ch_sync &&
    (!need_name || input_fn) &&
    (!need_pwd || pwd_fn) &&
    (!need_code || code_fn)
  )
    return mount(ch_fn, input_fn, pwd_fn, code_fn)
  lazySlot(
    body,
    un_li,
    () =>
      Promise.all([
        ch_fn,
        need_name && (input_fn || loadInput()),
        need_pwd && (pwd_fn || loadPwd()),
        need_code && (code_fn || loadCode())
      ]),
    ([chMount, Input, InputPassword, initCode]) =>
      mount(chMount, Input, InputPassword, initCode)
  )
}
