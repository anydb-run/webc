import '../../_demo/_.js'
import { $add, $div, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import InputDate, { InputMonth, InputYear } from '../_.js'

export default (dom) => {
  const wrap = $div('DemoCol DemoForm'),
    day = InputDate(wrap),
    note = $div('DemoMsg')
  $add(wrap, note)
  const bill = InputMonth(wrap),
    graduation = InputYear(wrap),
    un_text = $i18n((date, month, year, hint) => {
      day.init(date)
      bill.init(month)
      graduation.init(year)
      $txt(note, hint)
    })
  bill.setVal('2026-06')
  graduation.setVal('2024')
  $add(dom, wrap)
  return $unRoot(wrap, [un_text, day.unmount, bill.unmount, graduation.unmount])
}
