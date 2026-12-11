import './_.styl'
import '../_.js'
import '../../Btn/_.js'
import '../../Lg/_.js'
import '../../_demo/_.js'
import { $add, $btn, $div, $on, $rm, $span, $txt, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import lazyMount from '../../lazyMount/_.js'

const DELAY_MS = 700

// Standalone demo for pure-CSS Load indicator across sizes and lazyMount loading transition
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

  let done_txt = '',
    timer = null,
    un_lazy = null,
    done_el = null

  const runPreview = () => {
      clearTimeout(timer)
      un_lazy?.()
      done_el = null
      un_lazy = lazyMount(preview, () => {
        done_el = null
        return new Promise((resolve) => {
          timer = setTimeout(() => {
            resolve({
              default: (host) => {
                const msg = $div('DemoMsg')
                $txt(msg, done_txt)
                done_el = msg
                $add(host, msg)
                return () => {
                  done_el = null
                  $rm(host, msg)
                }
              }
            })
          }, DELAY_MS)
        })
      })
    },
    un_tap = $on(replay_btn, 'click', runPreview),
    un_i18n = $i18n((sm, md, big, replay, done) => {
      $txt(lbl_sm, sm)
      $txt(lbl_md, md)
      $txt(lbl_big, big)
      $txt(replay_btn, replay)
      done_txt = done
      if (done_el) $txt(done_el, done)
    })

  runPreview()

  return $un(
    [
      un_i18n,
      un_tap,
      () => {
        clearTimeout(timer)
        un_lazy?.()
      }
    ],
    () => $rm(dom, wrap)
  )
}
