import {
  CH_DRAFT,
  CH_LOAD,
  CH_LOGIN_LI,
  CH_RESET,
  CH_SEND,
  CH_SIGNUP,
  CL_CODE_ONLY,
  CL_MODE,
  CL_SUBMIT,
  DR_CLEAR,
  DR_GET,
  DR_SET,
  OA_MOUNT,
  P_ID,
  RESET,
  SIGNUP
} from '../../user/_.js'
import { $add, $attr, $div, $on, $one, $span, $txt } from '../../dom/_.js'
import { actionLabel, mainBtn } from '../../dom/action.js'
import { boxScope } from '../../Box/_.js'
import { loadCached, onIntent } from '../../preload/_.js'
import { loadAction } from '../../dom/request.js'
import { actionFields, loadCode, loginFields } from './field_li.js'
import channelChoice from './channel.js'
import {
  actionChannelLi,
  defaultLoginFind,
  loginChannelLi,
  modeFind,
  oauthLi
} from './plug.js'
import {
  T_AGREEMENT,
  T_AGREEMENT_HINT,
  T_BACK,
  T_BACK_RESET,
  T_BACK_SIGNUP,
  T_CODE,
  T_FAILED,
  T_NEW_PASSWORD,
  T_NICKNAME,
  T_PASSWORD,
  T_RESET,
  T_RESET_DONE,
  T_SIGNIN,
  T_SIGNUP,
  T_TITLE,
  T_VERIFY
} from '../text.js'

const fieldBind = (bind, un_li, [el, init, drop], name, label_idx, ac) => {
    el.required = true
    el.name ||= name
    if (ac) $attr(el, 'autocomplete', ac)
    bind((t) => init(t[label_idx]))
    un_li.push(drop)
    return el
  },
  fieldStack = (body) => {
    const fields = $div('AuthFields InputStack')
    $add(body, fields)
    return fields
  },
  submitAdd = (body, fields, bind, un_li, label_idx, onSubmit) => {
    const btn = mainBtn(),
      label = actionLabel(btn)
    btn.type = 'submit'
    bind((t) => $txt(label, t[label_idx]))
    un_li.push($on(body, 'submit', onSubmit))
    $add(fields, btn)
    return btn
  },
  loadAgreement = /*#__PURE__*/ loadCached(
    async () => (await import('../../BoxMd/_.js')).mdDialog
  ),
  agreement = (body, termsLoad, action, bind, un_li, notice) => {
    const row = $div('AuthAgreement'),
      hint = $span()
    let closed = false,
      scope
    bind((t) => $txt(hint, t[T_AGREEMENT_HINT]))
    $add(row, hint)
    const link = action(row, T_AGREEMENT, () => open()),
      [open, cancel] = loadAction(
        link,
        loadAgreement,
        async (dialog) => {
          scope ??= boxScope(dialog)
          body.inert = true
          try {
            await scope[0](termsLoad)
          } finally {
            if (!closed) {
              body.inert = false
              link.focus({ preventScroll: true })
            }
          }
        },
        () => notice(T_FAILED)
      )
    un_li.push(() => {
      closed = true
      cancel()
      scope?.[1]()
    })
    $add(body, row)
  }

// Generic plugin-driven auth form orchestrator.
export default (getPlugins, page, run, notice, modal, agreementSource) => {
  let active_ch_id, active_mode, login_target
  const sub_mode_map = new Map(),
    code_fields = new Map(),
    clearDraft = () => {
      const plugin_li = getPlugins()
      for (let i = 0; i < plugin_li.length; ++i)
        plugin_li[i][CH_DRAFT]?.[DR_CLEAR]()
      sub_mode_map.clear()
      active_ch_id = active_mode = login_target = undefined
    },
    currentLogin = (plugin_li) => {
      const login_ch_li = loginChannelLi(plugin_li)
      if (!login_ch_li.length) return null
      const found =
          login_ch_li.find((ch) => ch[P_ID] === active_ch_id) ?? login_ch_li[0],
        saved_mode = sub_mode_map.get(found[P_ID]),
        entry =
          found[CH_LOGIN_LI].find((item) => item[CL_MODE] === active_mode) ??
          found[CH_LOGIN_LI].find((item) => item[CL_MODE] === saved_mode) ??
          found[CH_LOGIN_LI][0]
      return [found, entry]
    },
    backToLogin = () => {
      const cur = currentLogin(getPlugins())
      if (!cur) return edit(0)
      const [ch, entry] = cur
      return edit(entry[CL_MODE], ch[CH_DRAFT][DR_GET](), ch)
    },
    change = (target_ch, next_mode, keyboard, explicit) => {
      const ch_entry_li = target_ch[CH_LOGIN_LI],
        chosen =
          explicit && next_mode
            ? ch_entry_li.find((item) => item[CL_MODE] === next_mode)
            : (ch_entry_li.find(
                (item) => item[CL_MODE] === sub_mode_map.get(target_ch[P_ID])
              ) ?? ch_entry_li[0])
      if (!chosen) return
      if (target_ch[P_ID] === active_ch_id && chosen[CL_MODE] === active_mode)
        return
      const account =
          target_ch[P_ID] === active_ch_id && login_target
            ? login_target.value.trim()
            : target_ch[CH_DRAFT][DR_GET](),
        body = edit(chosen[CL_MODE], account, target_ch)
      if (keyboard) $one(body, 'A')?.focus()
    },
    latestCh = (ch_id) =>
      getPlugins().find((plug) => plug[P_ID] === ch_id) ?? null,
    latestSubmit = (ch_id, entry_mode) =>
      latestCh(ch_id)?.[CH_LOGIN_LI].find(
        (item) => item[CL_MODE] === entry_mode
      )?.[CL_SUBMIT],
    codeField = (initCode, body, target, mode, ch, read) => {
      const key = mode + ':' + ch[P_ID]
      let mount = code_fields.get(key)
      if (!mount) {
        mount = initCode((account, signal) => {
          const cur_ch = latestCh(ch[P_ID])
          return run(cur_ch ? cur_ch[CH_SEND] : ch[CH_SEND], [
            mode,
            account,
            signal
          ])
        })
        code_fields.set(key, mount)
      }
      return mount(body, target, read)
    },
    edit = (mode, account = '', explicit_ch) => {
      const plugin_li = getPlugins(),
        is_signup = mode === SIGNUP,
        is_action = is_signup || mode === RESET
      if (!is_action) {
        const oauth_li = oauthLi(plugin_li),
          mountOauth = (body, un_li, primary) => {
            for (const plug of oauth_li)
              plug[OA_MOUNT](body, run, un_li, primary)
          }
        let matched = null
        if (explicit_ch) {
          const hit = explicit_ch[CH_LOGIN_LI].find(
            (item) => item[CL_MODE] === mode
          )
          if (hit) matched = [explicit_ch, hit]
        }
        if (!matched && mode) matched = modeFind(plugin_li, mode)
        if (!matched) matched = defaultLoginFind(loginChannelLi(plugin_li))
        if (!matched) {
          const [body, , , un_li] = page(T_TITLE, null, true, null)
          mountOauth(body, un_li, true)
          return body
        }
        const [ch, entry] = matched,
          entry_mode = entry[CL_MODE],
          code_only = Boolean(entry[CL_CODE_ONLY]),
          pwd = !code_only
        active_ch_id = ch[P_ID]
        active_mode = entry_mode
        sub_mode_map.set(ch[P_ID], entry_mode)
        const [body, action, bind, un_li, tabs] = page(
            T_TITLE,
            ch,
            entry_mode,
            null,
            T_BACK,
            change
          ),
          fields = fieldStack(body)
        loginFields(
          fields,
          un_li,
          ch[CH_LOAD],
          code_only,
          tabs,
          (chMount, field) => {
            const [target, read] = chMount(fields, account, un_li),
              secret =
                pwd &&
                fieldBind(
                  bind,
                  un_li,
                  field(fields),
                  'password',
                  T_PASSWORD,
                  'current-password'
                ),
              code =
                code_only &&
                fieldBind(
                  bind,
                  un_li,
                  codeField(field, fields, target, entry_mode, ch, read),
                  'code',
                  T_CODE
                ),
              submit = submitAdd(
                body,
                fields,
                bind,
                un_li,
                pwd ? T_SIGNIN : T_VERIFY,
                async (event) => {
                  event.preventDefault()
                  const id = read(),
                    token = code && code.value.trim()
                  if (!id) return target.focus()
                  if (secret && !secret.value) return secret.focus()
                  if (code && !token) return code.focus()
                  return run(
                    latestSubmit(ch[P_ID], entry_mode) ?? entry[CL_SUBMIT],
                    [id, code_only ? token : secret.value],
                    entry_mode,
                    submit
                  )
                }
              )
            login_target = target
            un_li.push(() => {
              login_target = undefined
              ch[CH_DRAFT][DR_SET](target.value.trim())
            })
            if (
              modal &&
              !$one(body, 'StepNav').contains(document.activeElement)
            )
              (target.value ? secret || code : target).focus()
          }
        )
        const nav = $div('AuthNav'),
          go = (key, next_mode) => {
            if (!actionChannelLi(plugin_li, next_mode).length) return
            const btn = action(nav, key, () =>
              edit(next_mode, login_target?.value.trim() ?? account)
            )
            un_li.push(onIntent(btn, loadCode))
          }
        go(T_SIGNUP, SIGNUP)
        go(T_RESET, RESET)
        $add(body, nav)
        mountOauth(body, un_li, false)
        return body
      }
      // Signup or reset action flow
      const ch_li = actionChannelLi(plugin_li, mode)
      if (!ch_li.length) return edit(0)
      const multiple = ch_li.length > 1,
        choose = (selected_id) =>
          channelChoice(
            page,
            backToLogin,
            ch_li,
            selected_id,
            (ch) => edit(mode, ch[CH_DRAFT][DR_GET](), ch),
            mode
          )
      if (!explicit_ch && multiple)
        return choose(active_ch_id ?? ch_li[0][P_ID])
      const ch = explicit_ch || ch_li[0],
        from_diff = !explicit_ch && ch[P_ID] !== active_ch_id,
        initial_acc = from_diff ? ch[CH_DRAFT][DR_GET]() : account
      let target
      const back = () => {
          ch[CH_DRAFT][DR_SET](target ? target.value.trim() : initial_acc)
          if (multiple) return choose(ch[P_ID])
          backToLogin()
        },
        title_idx = is_signup ? T_SIGNUP : T_RESET,
        back_idx = multiple
          ? is_signup
            ? T_BACK_SIGNUP
            : T_BACK_RESET
          : T_BACK,
        [body, action, bind, un_li] = page(
          title_idx,
          null,
          null,
          back,
          back_idx
        ),
        fields = fieldStack(body)
      actionFields(
        fields,
        un_li,
        ch[CH_LOAD],
        is_signup,
        (chMount, Input, InputPassword, initCode) => {
          const [input, read] = chMount(fields, initial_acc, un_li)
          target = input
          const name =
              is_signup &&
              fieldBind(
                bind,
                un_li,
                Input(fields),
                'nickname',
                T_NICKNAME,
                'nickname'
              ),
            secret = fieldBind(
              bind,
              un_li,
              InputPassword(fields),
              'new_password',
              T_NEW_PASSWORD,
              'new-password'
            ),
            code = fieldBind(
              bind,
              un_li,
              codeField(initCode, fields, target, mode, ch, read),
              'code',
              T_CODE
            ),
            submit = submitAdd(
              body,
              fields,
              bind,
              un_li,
              title_idx,
              async (event) => {
                event.preventDefault()
                const id = read(),
                  nickname = name && name.value.trim(),
                  token = code.value.trim()
                if (!id) return target.focus()
                if (name && !nickname) return name.focus()
                if (!secret.value) return secret.focus()
                if (!token) return code.focus()
                const cur_ch = latestCh(ch[P_ID]) ?? ch
                if (is_signup)
                  return run(
                    cur_ch[CH_SIGNUP],
                    [id, nickname, secret.value, token],
                    mode,
                    submit
                  )
                if (
                  await run(
                    cur_ch[CH_RESET],
                    [id, secret.value, token],
                    mode,
                    submit
                  )
                ) {
                  const pwd_entry = ch[CH_LOGIN_LI].find(
                    (item) => !item[CL_CODE_ONLY]
                  )
                  edit(pwd_entry ? pwd_entry[CL_MODE] : ch[P_ID], id, ch)
                  notice(T_RESET_DONE)
                }
              }
            )
          if (modal && !$one(body, 'StepNav').contains(document.activeElement))
            (target.value ? name || secret : target).focus()
        }
      )
      if (is_signup) {
        const termsLoad = agreementSource()
        if (termsLoad) agreement(body, termsLoad, action, bind, un_li, notice)
      }
      return body
    }
  return [edit, clearDraft]
}
