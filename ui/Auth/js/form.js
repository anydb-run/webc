import { EMAIL, PHONE, RESET, SIGNUP, SMS } from './const.js'
import { $add, $attr, $div, $on, $one, $span, $txt } from '../../dom/_.js'
import { actionLabel, mainBtn } from '../../dom/action.js'
import { boxScope } from '../../Box/_.js'
import { mdDialog } from '../../BoxMd/_.js'
import Input, { inputRequired } from '../../Input/_.js'
import withFields, { loadCode } from './field_li.js'
import { onIntent } from '../../preload/_.js'
import InputPassword from '../../InputPassword/_.js'
import provider from './provider.js'
import channelChoice, { channels, logins } from './channel.js'

const agreement = (body, url, action, bind, un_li) => {
  const row = $div('AuthAgreement'),
    hint = $span(),
    [open, close] = boxScope(mdDialog)
  bind((t) => $txt(hint, t.agreement_hint))
  $add(row, hint)
  const link = action(row, 'agreement', async () => {
    body.inert = true
    await open(url)
    if (!body.parentNode) return
    body.inert = false
    link.focus({ preventScroll: true })
  })
  $add(body, row)
  un_li.push(close)
}

// Remember identifiers by channel, never passwords or verification codes.
export default (
  phone_name,
  methods,
  providerLi,
  page,
  run,
  notice,
  modal,
  agreementUrl
) => {
  let login_mode = EMAIL,
    mobile_mode,
    selection,
    login_target,
    email_draft = '',
    phone_draft = ''
  const code_fields = new Map(),
    draftGet = (channel) => (channel === EMAIL ? email_draft : phone_draft),
    draftSet = (channel, value) => {
      if (channel === EMAIL) email_draft = value
      else phone_draft = value
    },
    clearDraft = () => {
      email_draft = phone_draft = ''
      selection = mobile_mode = login_target = undefined
    },
    change = (next, keyboard, explicit) => {
      const mode = next === PHONE && !explicit ? mobile_mode || PHONE : next
      if (mode === login_mode) return
      const channel = mode === EMAIL ? EMAIL : PHONE,
        body = edit(
          mode,
          channel === loginChannel() && login_target
            ? login_target.value.trim()
            : draftGet(channel)
        )
      if (keyboard) $one(body, 'A').focus()
    },
    codeField = (initCode, body, target, mode, channel, read) => {
      const key = mode + ':' + channel
      let mount = code_fields.get(key)
      if (!mount) {
        mount = initCode((account, signal) => {
          const [, send] = methods(channel)
          return run(send, [mode, account, signal])
        })
        code_fields.set(key, mount)
      }
      return mount(body, target, read)
    },
    loginChannel = () => (login_mode === EMAIL ? EMAIL : PHONE),
    backToLogin = () => edit(login_mode, draftGet(loginChannel())),
    edit = (mode, account = '', via) => {
      const [email, phone, sms] = logins(methods)
      if (mode === EMAIL && !email && (phone || sms)) mode = phone ? PHONE : SMS
      if (mode === PHONE && !phone && sms) mode = SMS
      const pwd = mode === EMAIL || mode === PHONE,
        verify = mode === SMS,
        primary = pwd || verify,
        signup = mode === SIGNUP
      if (primary) login_mode = mode
      if (mode === PHONE || verify) mobile_mode = mode
      const purpose = signup ? 'signup' : 'reset',
        channel_li = primary ? [] : channels(methods, mode),
        both = channel_li.length === 2,
        choose = (selected) =>
          channelChoice(
            page,
            backToLogin,
            selected,
            (channel) => edit(mode, draftGet(channel), channel),
            purpose
          )
      if (!via && both) return choose(loginChannel())
      let target
      const channel = primary ? loginChannel() : via || channel_li[0],
        back = () => {
          draftSet(channel, target ? target.value.trim() : account)
          if (both) return choose(channel)
          backToLogin()
        },
        mobile = channel === PHONE,
        title = primary ? 'title_text' : purpose,
        [body, action, bind, un_li] = page(
          title,
          primary && mode,
          primary ? null : back,
          both ? 'back_' + purpose : 'back',
          mobile_mode
        )
      if (mode === EMAIL && !email) {
        provider(body, providerLi(), run, bind, un_li)
        return body
      }
      if (!primary && !via && channel !== loginChannel())
        account = draftGet(channel)
      withFields(body, un_li, mobile, !pwd, (InputPhone, initCode) => {
        const phone_field = mobile && InputPhone(body, account, selection)
        if (mobile) {
          phone_field.setName(phone_name)
          un_li.push(() => {
            selection = phone_field.preference()
          })
        }
        const field = (name, [input, init, drop], autocomplete) => {
          inputRequired(input)
          input.name ||= name
          if (autocomplete) $attr(input, 'autocomplete', autocomplete)
          bind((t) => init(t[name]))
          un_li.push(drop)
          return input
        }
        target = mobile
          ? field('phone', [
              phone_field.input,
              phone_field.init,
              phone_field.unmount
            ])
          : field('email', Input(body, account, 'email'), 'username')
        const read = mobile ? phone_field.number : () => target.value.trim(),
          name = signup && field('nickname', Input(body), 'nickname'),
          secret =
            !verify &&
            field(
              pwd ? 'password' : 'new_password',
              InputPassword(body),
              pwd ? 'current-password' : 'new-password'
            ),
          code =
            !pwd &&
            field(
              'code',
              codeField(initCode, body, target, mode, channel, read)
            ),
          submit = mainBtn(),
          label = actionLabel(submit),
          commit = (call, ...args) => run(call, args, mode, submit),
          send = async (event) => {
            event.preventDefault()
            const id = read(),
              nickname = name && name.value.trim(),
              token = code && code.value.trim(),
              [login, , reset, register, loginSms] = methods(channel)
            if (!id) return target.focus()
            if (name && !nickname) return name.focus()
            if (secret && !secret.value) return secret.focus()
            if (code && !token) return code.focus()
            if (verify) return commit(loginSms, id, token)
            if (pwd) return commit(login, id, secret.value)
            if (signup)
              return commit(register, id, nickname, secret.value, token)
            if (await commit(reset, id, secret.value, token)) {
              edit(channel, id)
              notice('reset_done')
            }
          }
        submit.type = 'submit'
        bind((t) =>
          $txt(
            label,
            pwd ? t.signin : verify ? t.verify : signup ? t.signup : t.reset
          )
        )
        un_li.push($on(body, 'submit', send))
        $add(body, submit)
        if (signup) {
          const url = agreementUrl()
          if (url) agreement(body, url, action, bind, un_li)
        }
        if (primary) {
          login_target = target
          un_li.push(() => {
            login_target = undefined
            draftSet(channel, target.value.trim())
          })
          const nav = $div('AuthNav'),
            go = (key, next) => {
              if (!channels(methods, next).length) return
              const btn = action(nav, key, () =>
                edit(next, target.value.trim())
              )
              un_li.push(onIntent(btn, loadCode))
            }
          go('signup', SIGNUP)
          go('reset', RESET)
          $add(body, nav)
          provider(body, providerLi(), run, bind, un_li)
        }
        if (modal && !$one(body, 'StepNav').contains(document.activeElement))
          (target.value ? name || secret || code : target).focus()
      })
      return body
    }
  return [edit, change, clearDraft]
}
