import './_.styl'
import { demoMarkdown } from '../../_demo/_.js'
import '../../Btn/_.js'
import { $i18n } from '../../$i18n/_.js'
import { $add, $btn, $div, $on, $txt, $unRoot } from '../../dom/_.js'
import { boxScope } from '../../Box/_.js'
import mock from './mock.js'

export default (dom) => {
  const wrap = $div('DemoCol AuthDemo'),
    btn = $btn('Btn Main LgBtn'),
    restore = $btn('Btn Sm'),
    current = $div('DemoMsg'),
    note = $div('DemoMsg'),
    [dialog, onAuth, reset, close, configure] = mock(),
    [authOpen, dismiss] = boxScope(dialog)
  let status, empty, name
  const refresh = () => {
      if (status) $txt(current, name ? status(name) : empty)
    },
    open = async () => {
      btn.disabled = true
      await authOpen()
      if (!wrap.parentNode) return
      btn.disabled = false
      btn.focus()
    }
  $add(wrap, current, btn, note, restore)
  $add(dom, wrap)
  return $unRoot(wrap, [
    close,
    dismiss,
    onAuth((uid, rows) => {
      const found = rows.find(([id]) => id === uid)
      name = found ? found[1] : ''
      refresh()
    }),
    $on(btn, 'tap', open),
    $on(restore, 'tap', reset),
    $i18n(
      (
        open_signin,
        hint,
        active,
        guest,
        reset_demo,
        terms_title,
        terms_body,
        wechat,
        demo_user
      ) => {
        configure(demoMarkdown(terms_title, terms_body), wechat, demo_user)
        $txt(btn, open_signin)
        $txt(restore, reset_demo)
        $txt(note, hint)
        status = active
        empty = guest
        refresh()
      }
    )
  ])
}
