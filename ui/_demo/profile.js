import {
  contactSave,
  contactPromote,
  contactRemove
} from '../UserConf/contact.js'

// Keep profile data and object URLs local to one demo.
export const codeValid = (code) => code === '123456'

export default (demoName) => {
  const profile = new Map(),
    by_account = new Map(),
    password = new Map(),
    add = (uid, name, account = '', pwd, avatar = '') => {
      const phone = account.startsWith('+'),
        item_li = account ? [[account, true]] : []
      profile.set(uid, [
        name,
        phone ? [] : item_li,
        phone ? item_li : [],
        avatar
      ])
      if (account) by_account.set(account, uid)
      if (pwd) password.set(uid, pwd)
    },
    user = (uid) => {
      if (!profile.has(uid)) add(uid, demoName())
      return profile.get(uid)
    },
    load = (uid) => [...user(uid), password.has(uid)],
    rename = (uid, name) => {
      user(uid)[0] = name
      return 1
    },
    contact = (idx) => {
      const save = (uid, previous, account, code) => {
          if (!codeValid(code) || by_account.has(account)) return 0
          const row = user(uid)
          if (previous && !row[idx].some(([value]) => value === previous))
            return 0
          row[idx] = contactSave(row[idx], previous, account)
          by_account.delete(previous)
          by_account.set(account, uid)
          return 1
        },
        promote = (uid, account) => {
          const row = user(uid)
          if (!row[idx].some(([value]) => value === account)) return 0
          row[idx] = contactPromote(row[idx], account)
          return 1
        },
        remove = (uid, account) => {
          const row = user(uid),
            next = contactRemove(row[idx], account)
          if (next.length === row[idx].length) return 0
          row[idx] = next
          by_account.delete(account)
          return 1
        }
      return [save, promote, remove]
    },
    update = (uid, current, next) => {
      if ((password.get(uid) ?? '') !== current) return 0
      password.set(uid, next)
      return 1
    },
    release = (url) => {
      if (url.startsWith('blob:')) URL.revokeObjectURL(url)
    },
    upload = (uid, file) => {
      const row = user(uid)
      release(row[3])
      row[3] = URL.createObjectURL(file)
      return row[3]
    },
    clear = () => {
      for (const [, , , avatar] of profile.values()) release(avatar)
      profile.clear()
      by_account.clear()
      password.clear()
    }
  return {
    add,
    user,
    by_account,
    password,
    clear,
    operations: [load, rename, upload, contact(1), contact(2), update]
  }
}
