import { $un } from '../dom/_.js'
import { bc, setter } from '../rx/_.js'
import listen from '../rx/listen.js'
import { CURRENT, P_ID, U_ID, U_STATE } from './const.js'

const INVALIDATE = 1

// Each session owns its account state, broadcast channel, and registered auth plugins.
export default (onState) => {
  let accountLi,
    switchAccount,
    signout,
    signoutAll,
    forget,
    mountSettings,
    termsLoad,
    post,
    close,
    pending,
    snapshot,
    uid = 0,
    current = null,
    seq = 0,
    count = 0,
    reg_li = []
  const [subscribe, emit] = listen(),
    [subPlugin, emitPlugin] = listen(),
    stateSync = (next_uid, next_li, next_user) => {
      uid = next_uid
      current = next_user
      snapshot = next_li
      onState?.(uid, next_li ?? [], current)
    },
    clear = () => {
      pending = null
      stateSync(0, null, null)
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
      const found = row_li.find((row) => row[U_STATE] === CURRENT) ?? null
      stateSync(found ? found[U_ID] : 0, row_li, found)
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
    init = setter(
      (load, select, exit, exitAll, remove, settings, agreementLoad) => {
        accountLi = load
        switchAccount = select
        signout = exit
        signoutAll = exitAll
        forget = remove
        mountSettings = settings
        termsLoad = agreementLoad
        if (load && count) void read()
        else clear()
      }
    ),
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
    }),
    use = (...added_li) => {
      const owned = added_li.filter(Boolean)
      if (!owned.length) return () => {}
      const owned_set = new Set(owned),
        id_set = new Set(owned.map((plug) => plug[P_ID]))
      reg_li = [...reg_li.filter((plug) => !id_set.has(plug[P_ID])), ...owned]
      emitPlugin(reg_li)
      let active = true
      return () => {
        if (!active) return
        active = false
        const next_li = reg_li.filter((plug) => !owned_set.has(plug))
        if (next_li.length === reg_li.length) return
        reg_li = next_li
        emitPlugin(reg_li)
      }
    },
    pluginLi = () => reg_li,
    onPlugin = (fn) => {
      const un = subPlugin(fn)
      fn(reg_li)
      return un
    }
  return [
    init,
    watch,
    refresh,
    setBroadcast,
    read,
    () => !!accountLi,
    withActions,
    () => termsLoad,
    use,
    pluginLi,
    onPlugin
  ]
}
