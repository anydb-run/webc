import { CURRENT, EMAIL, PHONE, EXITED, SMS, MANAGE } from './const.js'
import {
  $add,
  $btn,
  $iconBtn,
  $attr,
  $on,
  $toggle,
  $span,
  $txt
} from '../../dom/_.js'
import { actionBar, actionBtn, addBtn } from '../../dom/action.js'
import ManageList from '../../ManageList/_.js'
import { popButton } from '../../Pop/_.js'
import Scroll from '../../Scroll/_.js'
import { authorize, canLogin } from './provider.js'

const accountTip = (row, btn, key, title, click, bind, un_li, cls) => {
  const [init, drop] = popButton(row, btn, click, 'start', cls)
  bind((t) => init(t[key](title)))
  un_li.push(drop)
}

export const accountBar = (body, action, edit, add) => {
  const bar = actionBar('AuthActions')
  if (add) action(bar, 'add', () => edit(EMAIL), addBtn())
  $add(body, bar)
  return bar
}

export default (
  switchAccount,
  signout,
  signoutAll,
  forget,
  mountSettings,
  list,
  login_li,
  providers,
  renderAvatar,
  page,
  run,
  edit,
  settingsOpen
) => {
  const [email, phone, sms] = login_li,
    [login, provider_li] = providers,
    pickAction = (main, state, uid, via, account, provider) => {
      if (state !== EXITED)
        return run.bind(null, switchAccount, [uid], null, main)
      if (provider) return authorize.bind(null, run, login, via, uid, main)
      if (via === EMAIL) return email && edit.bind(null, via, account)
      if (via === PHONE || via === SMS) {
        if (via === SMS && sms) return edit.bind(null, SMS, account)
        if (phone || sms) return edit.bind(null, phone ? PHONE : SMS, account)
      }
    },
    [body, action, bind, un_li] = page('account_title'),
    [group, sync, drop] = Scroll(body, 'v', 'AuthList Fit')
  un_li.push(
    drop,
    ManageList(
      group,
      list,
      ([, , state]) => state,
      (
        [uid, name, state, via, account, avatar],
        { row, tools, menu, un_li }
      ) => {
        const off = state === EXITED,
          current = state === CURRENT,
          main = $btn('AuthPick'),
          info = $span('AuthInfo'),
          label = $span('AuthName LgEllipsis'),
          status = $span('AuthStatus'),
          provider = provider_li.find(([, , id]) => id === via),
          pick = pickAction(main, state, uid, via, account, provider)
        $toggle(row, 'AuthUser', true)
        $toggle(row, 'Current', current)
        $toggle(row, 'Off', off)
        $txt(label, name)
        bind((t) =>
          $txt(status, current ? t.current : off ? t.signed_out : t.signed_in)
        )
        $add(info, label, status)
        $add(main, info)
        if (provider || (account && name !== account)) {
          const sub = $span('AuthAccount LgEllipsis')
          if (provider) bind(() => $txt(sub, provider[0]))
          else $txt(sub, account)
          $add(info, sub)
        }
        if (!off) {
          $add(main, $span('AuthEnter'))
          accountTip(
            row,
            main,
            current ? 'use_current' : 'switch_to',
            name,
            pick,
            bind,
            un_li,
            'AuthSelect'
          )
        } else {
          main.disabled = !pick
          if (pick) {
            bind((t) => $attr(main, 'aria-label', t.again(name)))
            un_li.push($on(main, 'tap', pick))
          }
          $add(row, main)
        }
        if (avatar) un_li.push(renderAvatar(tools, avatar))
        if (off) {
          const btn = $iconBtn('BtnIco AuthForget')
          accountTip(
            tools,
            btn,
            'forget',
            name,
            () => run(forget, [uid], MANAGE, btn),
            bind,
            un_li
          )
        } else {
          const item_li = [
            [
              (trigger) => run(signout, [uid], MANAGE, trigger),
              'AuthExit ManageDanger'
            ]
          ]
          if (mountSettings)
            item_li.unshift([
              settingsOpen.bind(null, mountSettings, uid),
              'AuthConfOpen'
            ])
          const labels = menu(item_li)
          bind((t) =>
            labels(
              t.account_actions(name),
              mountSettings ? [t.settings, t.exit] : [t.exit]
            )
          )
        }
      }
    )
  )
  sync()
  const add = canLogin(login_li, providers),
    exit = list.some(([, , state]) => state !== EXITED)
  if (!add && !exit) return
  const bar = accountBar(body, action, edit, add)
  if (exit) {
    const btn = actionBtn('AuthExitAll')
    action(bar, 'exit_all', () => run(signoutAll, [], MANAGE, btn), btn)
  }
}
