import './_.styl'
import '../../_demo/_.js'
import '../../Btn/_.js'
import { $i18n } from '../../$i18n/_.js'
import { $add, $btn, $div, $on, $txt, $unRoot } from '../../dom/_.js'
import { init } from '../_.js'
import source from './source.js'

const demo = () => {
  const [load, submit, close] = source()
  return [...init(load, submit), close]
}

export default (dom) => {
  const wrap = $div('DemoCol CaptchaDemo'),
    btn = $btn('Btn Main'),
    ac = new AbortController(),
    [mount, , close] = demo(),
    open = async () => {
      btn.disabled = true
      const [, captchaOpen, dispose] = demo()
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
