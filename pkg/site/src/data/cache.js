import { idbAvailable, idbOpen, idbReq, idbTx } from '@webc.site/ui/idb/_.js'
import { RT_OK } from '@webc.site/ui/router/_.js'
import shareRequest from '@webc.site/ui/rx/request.js'
import { jsonFetch } from './common.js'

const STORE = 'page',
  VERSION = 1,
  create = (db) => db.createObjectStore(STORE, { keyPath: 'url' })

// A language pack lists every live content-addressed page and side asset.
export default (lang) => {
  let opening
  const open = async () => {
      try {
        if (!idbAvailable()) return
        const db = await idbOpen('webc-page:' + lang, VERSION, create),
          reset = () => {
            opening = undefined
          }
        // Explicit close on versionchange does not emit a close event.
        db.addEventListener('versionchange', reset)
        db.onclose = reset
        return db
      } catch (err) {
        console.warn(err)
      }
    },
    access = async (mode, task, signal) => {
      try {
        const db = await (opening ??= open())
        if (db)
          return await idbTx(
            db,
            [STORE],
            mode,
            ([store]) => task(store),
            signal
          )
      } catch (err) {
        signal?.throwIfAborted()
        // Storage is optional. Never replay a network request on a failed write.
        console.warn(err)
      }
    },
    read = shareRequest(async (url, signal) => {
      const row = await access(
        'readonly',
        (store) => idbReq(store.get(url)),
        signal
      )
      signal.throwIfAborted()
      if (row) return [RT_OK, row.data]
      const result = await jsonFetch(url, signal),
        [code, data] = result
      if (code === RT_OK)
        await access('readwrite', (store) => store.put({ url, data }), signal)
      return result
    }),
    snapshot = async (pages, live, signal) => {
      const cached = new Map()
      await access(
        'readwrite',
        async (store) => {
          const read_li = []
          for (const url of await idbReq(store.getAllKeys())) {
            if (pages.has(url)) read_li.push(idbReq(store.get(url)))
            else if (!live.has(url)) store.delete(url)
          }
          for (const { url, data } of await Promise.all(read_li))
            cached.set(url, data)
        },
        signal
      )
      return cached
    }
  return [read, snapshot]
}
