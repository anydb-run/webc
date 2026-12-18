import '../../Btn/_.js'
import '../../_demo/_.js'
import { $add, $btn, $div, $on, $span, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import { toast, toastErr, toastRender } from '../_.js'

// Standalone demo for text, error and custom-rendered toast notifications
export default (dom) => {
  const wrap = $div('DemoRow ToastDemo'),
    btn_info = $btn('Btn'),
    btn_err = $btn('Btn Err'),
    btn_custom = $btn('Btn'),
    close_set = new Set()

  let saved_msg = '',
    failed_msg = ''
  const track = (close) => {
      close_set.add(close)
      return close
    },
    spawnCustom = () => {
      let close
      close = track(
        toastRender(
          (body) => {
            const code = $span('Mono')
            $txt(code, 'bun add @webc.site/cli')
            $add(body, code)
            return () => close_set.delete(close)
          },
          5,
          dom
        )
      )
    }

  $add(wrap, btn_info, btn_err, btn_custom)
  $add(dom, wrap)

  return $unRoot(wrap, [
    $i18n((info, error, custom, saved, failed) => {
      $txt(btn_info, info)
      $txt(btn_err, error)
      $txt(btn_custom, custom)
      saved_msg = saved
      failed_msg = failed
    }),
    $on(btn_info, 'tap', () => track(toast(saved_msg, 5, dom))),
    $on(btn_err, 'tap', () => track(toastErr(failed_msg, 5, dom))),
    $on(btn_custom, 'tap', spawnCustom),
    () => close_set.forEach((close) => close(true))
  ])
}
