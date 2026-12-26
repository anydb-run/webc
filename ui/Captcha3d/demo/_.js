import './_.styl'
import '../../_demo/_.js'
import { $add, $div, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import requestNew from '../../Captcha/demo/request.js'
import Captcha3d from '../_.js'

export default (dom) => {
  const wrap = $div('DemoCol Captcha3dDemo'),
    note = $div('DemoMsg'),
    stage = $div('FlightDemo'),
    [request, close] = requestNew(),
    ac = new AbortController()
  let board, timer
  const reset = async () => {
    let field
    try {
      ;[, , field] = await request(ac.signal)
    } catch (error) {
      if (ac.signal.aborted) return
      throw error
    }
    if (ac.signal.aborted) return
    board ??= Captcha3d(stage)
    board.play(
      field,
      () => {
        timer = setTimeout(reset, 600)
      },
      reset
    )
  }
  $add(wrap, stage, note)
  $add(dom, wrap)
  void reset()
  return $unRoot(wrap, [
    $i18n((hint) => $txt(note, hint)),
    () => {
      clearTimeout(timer)
      board?.drop()
      ac.abort()
      close()
    }
  ])
}
