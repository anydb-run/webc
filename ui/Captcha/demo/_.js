import './_.styl'
import '../../_demo/_.js'
import '../../Btn/_.js'
import { $i18n } from '../../$i18n/_.js'
import { $add, $btn, $div, $on, $txt, $unRoot } from '../../dom/_.js'
import mock from './mock.js'

export default (dom) => {
  const wrap = $div('DemoCol CaptchaDemo'),
    btn = $btn('Btn Main'),
    ac = new AbortController(),
    [mount, , close] = mock(),
    open = async () => {
      btn.disabled = true
      const [, captchaOpen, dispose] = mock()
      try {
        await captchaOpen(ac.signal)
      } finally {
        dispose()
        if (!ac.signal.aborted) {
          btn.disabled = false
          btn.focus()
        }
      }
    }
  $add(wrap, btn)
  $add(dom, wrap)
  return $unRoot(wrap, [
    mount(wrap),
    close,
    $on(btn, 'tap', open),
    $i18n((box) => $txt(btn, box)),
    () => ac.abort()
  ])
}
