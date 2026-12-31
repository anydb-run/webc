import './mount.styl'
import { langReady } from '../$i18n/ready.js'
import { $add, $div, $txt } from '../dom/_.js'
import { lazyView } from '../lazyMount/_.js'
import skeleton from '../Load/skeleton.js'

const pending = skeleton(1)

// The dynamic import includes the demo stylesheet. Keep the stage measurable
// while the demo and its children apply their initial translations.
export default (host, load, errText) =>
  lazyView(
    host,
    async (signal) => {
      const { default: mount } = await load()
      signal.throwIfAborted()
      const stage = $div('DemoStage')
      stage.inert = true
      $add(host, stage)
      await langReady(() => {
        const un = mount(stage)
        if (!un) return
        if (signal.aborted) un()
        else signal.addEventListener('abort', un, { once: true })
      })
      return stage
    },
    (stage) => {
      stage.inert = false
    },
    { pending, failed: errText && ((btn) => $txt(btn, errText())) }
  )
