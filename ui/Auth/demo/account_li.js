import {
  ACCEPTED,
  CURRENT,
  EMAIL,
  PHONE,
  NOT_REGISTERED,
  REJECTED,
  SIGNIN,
  EXITED,
  SMS
} from '../../user/_.js'
import profileNew, { codeValid } from '../../_demo/profile.js'
import { sendCode } from '../../_demo/request.js'
import { storeRead, storeWrite } from '../../store/_.js'

export const KEY = 'webc:demo:accounts'

const fixture = [
    [1, 'Mira', 'mira@example.com'],
    [2, 'Kai', 'kai@example.com'],
    [3, 'Alex', 'demo@example.com'],
    [4, 'Noah', '+8613800000000']
  ],
  avatars = new Map([
    [1, 'Sunset'],
    [3, 'Summit'],
    [1042, 'Forest']
  ]),
  // Provider type IDs identify login methods. User IDs belong to the account service.
  identities = new Map([
    [11, [1017, 'Ada']],
    [12, [1026, 'Iris']],
    [13, [1031, 'Leo']],
    [14, [1038, 'Nora']],
    [15, [1042, '林夏']],
    [16, [1059, 'Luca']],
    [17, [1064, 'Zoe']],
    [18, [1072, 'Theo']],
    [19, [1088, 'Maya']]
  ]),
  initial = () => [
    [1, CURRENT, EMAIL],
    [2, SIGNIN, EMAIL],
    [3, EXITED, EMAIL]
  ],
  rows = () => {
    const raw = storeRead(KEY)
    return raw ? JSON.parse(raw) : initial()
  },
  save = (list) => {
    storeWrite(KEY, JSON.stringify(list))
    return ACCEPTED
  }

// Store numeric session rows only. InputPhone manages its own local draft.
export default (demoName) => {
  const { add, user, by_account, password, clear, operations } =
      profileNew(demoName),
    init = () => {
      clear()
      for (const [uid, name, account] of fixture)
        add(uid, name, account, 'demo', avatars.get(uid))
      for (const [uid, name] of identities.values())
        add(uid, name, '', undefined, avatars.get(uid))
    },
    read = () =>
      rows().map(([uid, state, via]) => {
        const [name, email_li, phone_li, avatar] = user(uid),
          item_li =
            via === EMAIL
              ? email_li
              : via === PHONE || via === SMS
                ? phone_li
                : [],
          found = item_li.find(([, primary]) => primary),
          account = found ? found[0] : '',
          row = [uid, name, state, via]
        if (account || avatar) row.push(account)
        if (avatar) row.push(avatar)
        return row
      }),
    activate = (list, row) => {
      for (const item of list) if (item[1] === CURRENT) item[1] = SIGNIN
      row[1] = CURRENT
      save(list)
      const [uid] = row
      return [uid, user(uid)[0]]
    },
    select = (uid) => {
      const list = rows(),
        row = list.find(([id]) => id === uid)
      return row && row[1] !== EXITED ? activate(list, row) : REJECTED
    },
    enter = (uid, via) => {
      const list = rows(),
        row = [uid, SIGNIN, via]
      return activate([row, ...list.filter(([id]) => id !== uid)], row)
    },
    signout = (uid) => {
      const list = rows(),
        row = list.find(([id]) => id === uid)
      if (!row) return REJECTED
      row[1] = EXITED
      return save(list)
    },
    signoutAll = () => save(rows().map(([uid, , via]) => [uid, EXITED, via])),
    forget = (uid) =>
      save(rows().filter(([id, state]) => id !== uid || state !== EXITED)),
    login = (channel, account, pwd) => {
      const uid = by_account.get(account)
      if (!uid) return NOT_REGISTERED
      return password.get(uid) === pwd ? enter(uid, channel) : REJECTED
    },
    signup = (channel, account, name, pwd, code) => {
      if (!codeValid(code) || by_account.has(account)) return REJECTED
      const uid = Date.now()
      add(uid, name, account, pwd)
      return enter(uid, channel)
    },
    resetPassword = (account, pwd, code) => {
      const uid = by_account.get(account)
      if (!codeValid(code) || !uid) return REJECTED
      password.set(uid, pwd)
      return ACCEPTED
    },
    sms = (account, code) => {
      if (!codeValid(code)) return REJECTED
      const uid = by_account.get(account)
      return uid ? enter(uid, SMS) : NOT_REGISTERED
    },
    authorize = (type_id, requested) => {
      const [uid] = identities.get(type_id)
      return requested && requested !== uid ? REJECTED : enter(uid, type_id)
    },
    methods = (channel) => [
      login.bind(null, channel),
      sendCode,
      resetPassword,
      signup.bind(null, channel),
      channel === PHONE && sms
    ],
    reset = () => {
      init()
      save(initial())
    }
  init()
  return [
    [read, select, signout, signoutAll, forget],
    methods,
    authorize,
    reset,
    operations,
    clear
  ]
}
