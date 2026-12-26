import { $add, $div, $rm } from '../../dom/_.js'
import { lazyView } from '../../lazyMount/_.js'
import preload from '../../preload/_.js'

const [loadPhone, phone] = preload(
    async () => (await import('../../InputPhone/_.js')).default
  ),
  [loadCode, code] = preload(
    async () => (await import('../../InputCode/_.js')).init
  )

export { loadCode }

// Keep navigation live while the selected channel loads. StepNav cancels stale mounts.
export default (body, un_li, mobile, verify, mount) => {
  const InputPhone = phone(),
    initCode = code()
  if ((!mobile || InputPhone) && (!verify || initCode))
    return mount(InputPhone, initCode)
  const slot = $div()
  $add(body, slot)
  un_li.push(
    lazyView(
      slot,
      () => Promise.all([mobile && loadPhone(), verify && loadCode()]),
      ([phoneMount, codeInit]) => {
        mount(phoneMount, codeInit)
        $rm(slot)
      }
    )
  )
}
