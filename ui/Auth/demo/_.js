import './_.styl'
import { demoMarkdown } from '../../_demo/_.js'
import '../../Btn/_.js'
import Switch from '../../Switch/_.js'
import { $i18n } from '../../$i18n/_.js'
import { $add, $btn, $div, $on, $txt, $unRoot } from '../../dom/_.js'
import { boxScope } from '../../Box/_.js'
import mock from './mock.js'

export default (dom) => {
  const wrap = $div('DemoCol AuthDemo'),
    toggles = $div('AuthDemoOpts'),
    btn = $btn('Btn Main LgBtn'),
    restore = $btn('Btn Sm'),
    current = $div('DemoMsg'),
    note = $div('DemoMsg'),
    [dialog, onAuth, reset, close, configure, setEnabled] = mock(),
    [authOpen, dismiss] = boxScope(dialog),
    termsLoad = demoMarkdown((show) =>
      $i18n((terms_title, terms_body) => show(terms_title, terms_body))
    ),
    flags = [true, true, true, true, true],
    switch_li = flags.map((checked, idx) =>
      Switch(toggles, checked, (val) => {
        flags[idx] = val
        setEnabled(flags)
      })
    )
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
  $add(wrap, current, toggles, btn, note, restore)
  $add(dom, wrap)
  return $unRoot(wrap, [
    close,
    dismiss,
    ...switch_li.map(([, , drop]) => drop),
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
        wechat,
        demo_user,
        opt_account,
        opt_email,
        opt_phone_pwd,
        opt_sms,
        opt_oauth
      ) => {
        configure(termsLoad, wechat, demo_user)
        const opt_li = [
          opt_account,
          opt_email,
          opt_phone_pwd,
          opt_sms,
          opt_oauth
        ]
        for (let i = 0; i < switch_li.length; ++i) switch_li[i][1](opt_li[i])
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
