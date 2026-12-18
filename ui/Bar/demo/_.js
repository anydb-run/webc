import '../../_demo/_.js'
import '../../Btn/_.js'
import { $i18n } from '../../$i18n/_.js'
import { $add, $btn, $div, $on, $rm, $txt, $un } from '../../dom/_.js'
import barStart from '../_.js'

export default (dom) => {
  const row = $div('DemoRow'),
    btn_fast = $btn('Btn'),
    btn_slow = $btn('Btn Main'),
    btn_multi = $btn('Btn'),
    msg = $div('DemoMsg'),
    pending = new Map()
  let t_done = ''

  const run = (ms, suffix) => {
      const done = barStart(),
        timer = setTimeout(() => {
          pending.delete(timer)
          done()
          if (suffix) $txt(msg, t_done + suffix)
        }, ms)
      pending.set(timer, done)
    },
    un_li = [
      $on(btn_fast, 'tap', () => run(80, ' (80ms)')),
      $on(btn_slow, 'tap', () => run(1200, ' (1200ms)')),
      $on(btn_multi, 'tap', () => {
        run(500)
        run(1100, ' (2 tasks)')
      }),
      $i18n((fast, slow, multi, done) => {
        $txt(btn_fast, fast)
        $txt(btn_slow, slow)
        $txt(btn_multi, multi)
        t_done = done
      })
    ]

  $add(row, btn_fast, btn_slow, btn_multi)
  $add(dom, row, msg)
  return $un(un_li, () => {
    pending.forEach((done, timer) => {
      clearTimeout(timer)
      done()
    })
    pending.clear()
    $rm(row)
    $rm(msg)
  })
}
