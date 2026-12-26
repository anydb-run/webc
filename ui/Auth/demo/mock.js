import { storeWrite } from '../../store/_.js'
import { storageKey } from '../../InputPhone/store.js'
import { authBind } from '../_.js'
import PROVIDER_LI from '../provider_li.js'
import accounts, { KEY } from './account_li.js'
import settings, { renderAvatar } from '../../_demo/setting.js'
import { $un } from '../../dom/_.js'
import { wait } from '../../_demo/request.js'

const PHONE_NAME = 'auth-demo'

export default () => {
  let demo_name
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
    [init, onAuth, refresh, setBroadcast, , dialog] = authBind(
      methods,
      () => [authorize, provider_li],
      renderAvatar,
      PHONE_NAME
    ),
    mountSettings = settings(profile),
    close = $un([clear, setBroadcast(KEY)]),
    reset = () => {
      storeWrite(storageKey(PHONE_NAME), '')
      restore()
      void refresh()
    },
    configure = (url, wechat, demo_user) => {
      demo_name = demo_user
      wechat_row[0] = wechat
      init(
        read,
        select_wait,
        signout_wait,
        signout_all_wait,
        forget_wait,
        mountSettings,
        url
      )
    }
  return [dialog, onAuth, reset, close, configure]
}
