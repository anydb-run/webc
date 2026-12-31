import { storeWrite } from '../../store/_.js'
import { storageKey } from '../../InputPhone/store.js'
import { authBind } from '../_.js'
import authAccount from '../../AuthAccount/_.js'
import authMail from '../../AuthMail/_.js'
import authSms from '../../AuthSms/_.js'
import authOauth from '../../AuthOauth/_.js'
import PROVIDER_LI from '../../AuthOauth/provider_li.js'
import accounts, { KEY } from './account_li.js'
import settings, { renderAvatar } from '../../_demo/setting.js'
import { $un } from '../../dom/_.js'
import { wait } from '../../_demo/request.js'
import { EMAIL, PHONE } from '../../user/_.js'

const PHONE_NAME = 'auth-demo'

export default () => {
  let demo_name,
    off_plugins = () => {},
    cur_flags = [true, true, true, true, true]
  const provider_li = PROVIDER_LI.map((row) => row.slice()),
    [
      [read, select, signout, signoutAll, forget],
      methods,
      authorize,
      restore,
      profile,
      clear
    ] = accounts(() => demo_name),
    select_wait = wait(select),
    signout_wait = wait(signout),
    signout_all_wait = wait(signoutAll),
    forget_wait = wait(forget),
    wechat_row = provider_li.find(([, cls]) => cls === 'WeChat'),
    [init, onAuth, refresh, setBroadcast, , dialog, use] = authBind(),
    mountSettings = settings(profile),
    [emailLogin, emailSend, emailReset, emailSignup] = methods(EMAIL),
    [phoneLogin, smsSend, smsReset, smsSignup, smsLogin] = methods(PHONE),
    applyPlugins = (flags) => {
      cur_flags = flags.slice()
      const [use_account, use_email, use_phone_pwd, use_sms, use_oauth] =
          cur_flags,
        list = []
      if (use_account) list.push(authAccount(renderAvatar))
      if (use_email)
        list.push(authMail(emailLogin, emailSend, emailReset, emailSignup))
      if (use_phone_pwd || use_sms)
        list.push(
          authSms(
            use_sms ? smsLogin : undefined,
            use_phone_pwd ? phoneLogin : undefined,
            smsSend,
            use_phone_pwd ? smsReset : undefined,
            smsSignup,
            PHONE_NAME
          )
        )
      if (use_oauth) list.push(authOauth(authorize, provider_li))
      off_plugins()
      off_plugins = use(...list)
    },
    close = $un([clear, () => off_plugins(), setBroadcast(KEY)]),
    reset = () => {
      storeWrite(storageKey(PHONE_NAME), '')
      restore()
      void refresh()
    },
    configure = (termsLoad, wechat, demo_user) => {
      demo_name = demo_user
      wechat_row[0] = wechat
      init(
        read,
        select_wait,
        signout_wait,
        signout_all_wait,
        forget_wait,
        mountSettings,
        termsLoad
      )
    }
  applyPlugins(cur_flags)
  return [dialog, onAuth, reset, close, configure, applyPlugins]
}
