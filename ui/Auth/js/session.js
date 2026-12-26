import { $un } from '../../dom/_.js'
import { bc, setter } from '../../rx/_.js'
import listen from '../../rx/listen.js'
import { CURRENT } from './const.js'

const INVALIDATE = 1

export const INIT = 0,
  WATCH = 1,
  REFRESH = 2,
  BROADCAST = 3,
  READY = 5

// Each session owns its channel and the latest account query.
export default () => {
  let accountLi,
    switchAccount,
    signout,
    signoutAll,
    forget,
    mountSettings,
    agreement_url,
    post,
    close,
    pending,
    snapshot,
    uid,
    seq = 0,
    count = 0
  const [subscribe, emit] = listen(),
    clear = () => {
      pending = snapshot = null
    },
    read = async () => {
      clear()
      if (!count || !accountLi) return
      const token = ++seq
      pending = token
      let row_li
      try {
        row_li = await accountLi()
      } catch (err) {
        if (token === pending) {
          pending = null
          emit(0, null, err)
        }
        return
      }
      if (token !== pending) return
      pending = null
      const current = row_li.find(([, , state]) => state === CURRENT)
      uid = current?.[0] ?? 0
      snapshot = row_li
      emit(uid, row_li)
    },
    watch = (fn, fail) => {
      const notify = async (id, rows, err) => {
          try {
            if (rows) await fn(id, rows)
            else await fail?.(err)
          } catch (error) {
            console.error(error)
          }
        },
        un = subscribe(notify)
      ++count
      if (snapshot) void notify(uid, snapshot)
      else if (!pending && accountLi) void read()
      return $un([un], () => {
        if (--count === 0) clear()
      })
    },
    refresh = () => {
      if (post) post(INVALIDATE)
      return read()
    },
    withActions = (view, ...args) =>
      view(switchAccount, signout, signoutAll, forget, mountSettings, ...args),
    init = setter((load, select, exit, exitAll, remove, settings, url) => {
      accountLi = load
      switchAccount = select
      signout = exit
      signoutAll = exitAll
      forget = remove
      mountSettings = settings
      agreement_url = url
      if (load && count) void read()
      else clear()
    }),
    setBroadcast = setter((name) => {
      if (close) close()
      post = close = undefined
      if (!name) return
      const [send, on, stop] = bc(name)
      post = send
      close = stop
      on((data) => {
        if (send === post && data === INVALIDATE) void read()
      })
    })
  return [
    init,
    watch,
    refresh,
    setBroadcast,
    read,
    () => !!accountLi,
    withActions,
    () => agreement_url
  ]
}
