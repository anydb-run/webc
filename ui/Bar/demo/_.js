import '../../_demo/_.js'
import '../../Btn/_.js'
import { $i18n } from '@webc.site/i18n'
import { $add, $btn, $div, $on, $txt, $un } from '../../dom/_.js'
import { barRun, barStart } from '../_.js'

export default (dom) => {
  const row = $div('DemoRow'),
    btn_fast = $btn('Btn'),
    btn_slow = $btn('Btn Main'),
    btn_multi = $btn('Btn'),
    msg = $div('DemoMsg')

  let t_done = ''

  const un_fast = $on(btn_fast, 'tap', () => {
      const done = barStart()
      setTimeout(() => {
        done()
        $txt(msg, t_done + ' (80ms)')
      }, 80)
    }),
    un_slow = $on(btn_slow, 'tap', async () => {
      await barRun(() => new Promise((r) => setTimeout(r, 1200)))
      $txt(msg, t_done + ' (1200ms)')
    }),
    un_multi = $on(btn_multi, 'tap', () => {
      const d1 = barStart(),
        d2 = barStart()
      setTimeout(() => d1(), 500)
      setTimeout(() => {
        d2()
        d2()
        $txt(msg, t_done + ' (2 tasks)')
      }, 1100)
    }),
    un_i18n = $i18n((fast, slow, multi, done) => {
      $txt(btn_fast, fast)
      $txt(btn_slow, slow)
      $txt(btn_multi, multi)
      t_done = done
    })

  $add(row, btn_fast, btn_slow, btn_multi)
  $add(dom, row, msg)

  return $un([un_fast, un_slow, un_multi, un_i18n])
}
