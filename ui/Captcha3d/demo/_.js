import './_.styl'
import '../../_demo/_.js'
import { $add, $hub, $div, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import source from '../../Captcha/demo/source.js'
import Captcha3d from '../_.js'

export default (dom) => {
  const wrap = $div('DemoCol Captcha3dDemo'),
    note = $div('DemoMsg'),
    stage = $div('FlightDemo'),
    [request, , close] = source(),
    ac = new AbortController()
  const board = Captcha3d(stage)
  let timer, deferred
  const reset = async () => {
    deferred = document.hidden
    if (deferred) return
    let field
    try {
      ;[[, field]] = await Promise.all([request(ac.signal), board.prepare()])
    } catch (error) {
      if (ac.signal.aborted) return
      $txt(note, error.message)
      return
    }
    if (ac.signal.aborted) return
    board.play(
      field,
      () => {
        timer = setTimeout(reset, 600)
      },
      reset
    )
    sync()
  }
  const sync = () => {
    if (deferred && !document.hidden) void reset()
    else board.setActive(!document.hidden && document.hasFocus())
  }
  $add(wrap, stage, note)
  $add(dom, wrap)
  void reset()
  return $unRoot(wrap, [
    $hub(document, 'visibilitychange', sync),
    $hub(window, 'blur', () => board.setActive(false)),
    $hub(window, 'focus', sync),
    $i18n((hint) => $txt(note, hint)),
    () => {
      clearTimeout(timer)
      board.drop()
      ac.abort()
      close()
    }
  ])
}
