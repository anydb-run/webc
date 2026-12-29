import { $i18n } from '../$i18n/_.js'
import Avatar from '../Avatar/_.js'
import { hook } from '../rx/_.js'
import {
  $add,
  $attr,
  $btn,
  $iconBtn,
  $on,
  $span,
  $toggle,
  $txt
} from '../dom/_.js'
import { actionBar, actionBtn, addBtn } from '../dom/action.js'
import ManageList from '../ManageList/_.js'
import { popButton } from '../Pop/_.js'
import Scroll from '../Scroll/_.js'
import {
  CH_LOGIN_LI,
  CH_MATCH,
  CURRENT,
  EXITED,
  MANAGE,
  OA_MATCH,
  PLUG_CHANNEL,
  PLUG_OAUTH,
  P_KIND,
  U_ACCOUNT,
  U_AVATAR,
  U_ID,
  U_NAME,
  U_STATE,
  U_VIA,
  canLogin
} from '../user/_.js'

const T_CURRENT = 0,
  T_SIGNED_IN = 1,
  T_SIGNED_OUT = 2,
  T_ADD = 3,
  T_EXIT = 4,
  T_EXIT_ALL = 5,
  T_FORGET = 6,
  T_USE_CURRENT = 7,
  T_AGAIN = 8,
  T_SWITCH_TO = 9,
  T_ACTIONS = 10,
  T_SETTINGS = 11,
  onText = (apply) =>
    $i18n(
      (
        current,
        signed_in,
        signed_out,
        add,
        exit,
        exit_all,
        forget,
        use_current,
        again,
        switch_to,
        account_actions,
        settings
      ) =>
        apply([
          current,
          signed_in,
          signed_out,
          add,
          exit,
          exit_all,
          forget,
          use_current,
          again,
          switch_to,
          account_actions,
          settings
        ])
    ),
  accountTip = (row, btn, idx, title, click, bind, un_li, cls) => {
    const [init, drop] = popButton(row, btn, click, 'start', cls)
    bind((t) => init(t[idx](title)))
    un_li.push(drop)
  },
  pickMatch = (plugin_li, via) => {
    for (let i = 0; i < plugin_li.length; ++i) {
      const plug = plugin_li[i]
      if (plug[P_KIND] === PLUG_OAUTH) {
        const hit = plug[OA_MATCH](via)
        if (hit) return [true, hit[0], hit[1]]
      } else if (plug[P_KIND] === PLUG_CHANNEL && plug[CH_LOGIN_LI].length) {
        const mode = plug[CH_MATCH](via)
        if (mode) return [false, mode, null]
      }
    }
    return null
  }

export default (
  renderAvatar = Avatar,
  switchAccount,
  signout,
  signoutAll,
  forget,
  mountSettings,
  list,
  plugin_li,
  page,
  run,
  edit,
  settingsOpen
) => {
  const [body, action, , un_li] = page(null),
    [bind, emitText] = hook(true),
    [group, sync, drop] = Scroll(body, 'v', 'AuthList Fit')
  un_li.push(
    onText(emitText),
    drop,
    ManageList(
      group,
      list,
      (row) => row[U_STATE],
      (row, { row: el, tools, menu, un_li: row_un }) => {
        const uid = row[U_ID],
          name = row[U_NAME],
          state = row[U_STATE],
          via = row[U_VIA],
          account = row[U_ACCOUNT],
          avatar = row[U_AVATAR],
          off = state === EXITED,
          current = state === CURRENT,
          main = $btn('AuthPick'),
          info = $span('AuthInfo'),
          label = $span('AuthName LgEllipsis'),
          status = $span('AuthStatus'),
          matched = pickMatch(plugin_li, via),
          oauth = matched?.[0] ? matched : null,
          pick =
            state !== EXITED
              ? () => run(switchAccount, [uid], null, main)
              : oauth
                ? () => oauth[2](run, uid, main)
                : matched
                  ? () => edit(matched[1], account)
                  : null,
          rowBind = (fn) => row_un.push(bind(fn))
        $toggle(el, 'AuthUser', true)
        $toggle(el, 'Current', current)
        $toggle(el, 'Off', off)
        $txt(label, name)
        rowBind((t) =>
          $txt(
            status,
            current ? t[T_CURRENT] : off ? t[T_SIGNED_OUT] : t[T_SIGNED_IN]
          )
        )
        $add(info, label, status)
        $add(main, info)
        if (oauth || (account && name !== account)) {
          const sub = $span('AuthAccount LgEllipsis')
          if (oauth) rowBind(() => $txt(sub, oauth[1]()))
          else $txt(sub, account)
          $add(info, sub)
        }
        if (!off) {
          $add(main, $span('AuthEnter'))
          accountTip(
            el,
            main,
            current ? T_USE_CURRENT : T_SWITCH_TO,
            name,
            pick,
            rowBind,
            row_un,
            'AuthSelect'
          )
        } else {
          main.disabled = !pick
          if (pick) {
            rowBind((t) => $attr(main, 'aria-label', t[T_AGAIN](name)))
            row_un.push($on(main, 'tap', pick))
          }
          $add(el, main)
        }
        if (avatar) row_un.push(renderAvatar(tools, avatar))
        if (off) {
          const btn = $iconBtn('BtnIco AuthForget')
          accountTip(
            tools,
            btn,
            T_FORGET,
            name,
            () => run(forget, [uid], MANAGE, btn),
            rowBind,
            row_un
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
              () =>
                settingsOpen(mountSettings, uid, (setLabel) =>
                  bind((t) => setLabel(t[T_SETTINGS]))
                ),
              'AuthConfOpen'
            ])
          const labels = menu(item_li)
          rowBind((t) =>
            labels(
              t[T_ACTIONS](name),
              mountSettings ? [t[T_SETTINGS], t[T_EXIT]] : [t[T_EXIT]]
            )
          )
        }
      }
    )
  )
  sync()
  const add = canLogin(plugin_li),
    exit = list.some((row) => row[U_STATE] !== EXITED)
  if (!add && !exit) return
  const bar = actionBar('AuthActions')
  if (add) {
    const add_btn = addBtn()
    action(bar, null, () => edit(0), add_btn)
    un_li.push(bind((t) => $txt(add_btn, t[T_ADD])))
  }
  $add(body, bar)
  if (exit) {
    const btn = actionBtn('AuthExitAll')
    action(bar, null, () => run(signoutAll, [], MANAGE, btn), btn)
    un_li.push(bind((t) => $txt(btn, t[T_EXIT_ALL])))
  }
}
