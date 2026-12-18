import './_.styl'
import '../_.js'
import '../../Btn/_.js'
import '../../Lg/_.js'
import '../../_demo/_.js'
import { $add, $btn, $div, $on, $span, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import { lazyView } from '../../lazyMount/_.js'

const DELAY_MS = 700

// Standalone demo for pure-CSS Load indicator across sizes and lazy loading transition
export default (dom) => {
  const wrap = $div('DemoCol LoadDemo'),
    sizes = $div('Sizes'),
    chip_sm = $div('Lg Chip'),
    chip_md = $div('Lg Chip'),
    chip_big = $div('Lg Chip'),
    lbl_sm = $span(),
    lbl_md = $span(),
    lbl_big = $span(),
    preview = $div('Lg Preview'),
    replay_btn = $btn('Btn')

  $add(chip_sm, $span('Load Sm'), lbl_sm)
  $add(chip_md, $span('Load'), lbl_md)
  $add(chip_big, $span('Load Big'), lbl_big)
  $add(sizes, chip_sm, chip_md, chip_big)
  $add(wrap, sizes, preview, replay_btn)
  $add(dom, wrap)

  let timer, un_lazy
  const done_el = $div('DemoMsg'),
    load = () =>
      new Promise((resolve) => {
        timer = setTimeout(resolve, DELAY_MS)
      }),
    stop = () => {
      clearTimeout(timer)
      un_lazy?.()
    },
    runPreview = () => {
      stop()
      un_lazy = lazyView(preview, load, () => $add(preview, done_el))
    },
    un_tap = $on(replay_btn, 'click', runPreview),
    un_i18n = $i18n((sm, md, big, replay, done) => {
      $txt(lbl_sm, sm)
      $txt(lbl_md, md)
      $txt(lbl_big, big)
      $txt(replay_btn, replay)
      $txt(done_el, done)
    })

  runPreview()

  return $unRoot(wrap, [un_i18n, un_tap, stop])
}
