import '../../_demo/_.js'
import '../../Btn/_.js'
import { $i18n } from '../../$i18n/_.js'
import { $add, $attr, $btn, $div, $on, $txt, $unRoot } from '../../dom/_.js'
import { confirmOpen } from '../_.js'

const REFRESH = 0,
  REMOVE = 1,
  CANCEL = 2

export default (dom) => {
  const wrap = $div('DemoCol'),
    row = $div('DemoRow'),
    note = $div('DemoMsg'),
    btn_li = [$btn('Btn'), $btn('Btn')]

  let prompt_li, result_li, current, update, close, status

  const ask = async (idx) => {
      if (close) return
      current = idx
      const [result, init, dismiss] = confirmOpen(...prompt_li[idx])
      update = init
      close = dismiss
      const accepted = await result
      if (close !== dismiss) return
      close = update = undefined
      status = accepted ? idx : CANCEL
      $txt(note, result_li[status])
    },
    un_text = $i18n(
      (
        refresh,
        remove,
        refresh_title,
        refresh_detail,
        remove_title,
        remove_detail,
        removed,
        refreshed,
        cancelled
      ) => {
        prompt_li = [
          [refresh_title, refresh_detail, refresh],
          [remove_title, remove_detail, remove]
        ]
        result_li = [refreshed, removed, cancelled]
        $txt(btn_li[REFRESH], refresh)
        $txt(btn_li[REMOVE], remove)
        $txt(note, result_li[status])
        update?.(...prompt_li[current])
      }
    )

  $attr(note, 'role', 'status')
  $add(row, ...btn_li)
  $add(wrap, row, note)
  $add(dom, wrap)
  return $unRoot(wrap, [
    un_text,
    ...btn_li.map((btn, i) => $on(btn, 'tap', ask.bind(null, i))),
    () => {
      close?.()
      close = undefined
    }
  ])
}
