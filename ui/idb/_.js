// A blocked open can still succeed after the caller has stopped waiting.
export const idbAvailable = () => Boolean(globalThis.indexedDB),
  idbReq = (req) =>
    new Promise((resolve, reject) => {
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    }),
  idbOpen = (name, version, onUpgrade) =>
    new Promise((resolve, reject) => {
      const req = indexedDB.open(name, version)
      let blocked = false
      req.onblocked = () => {
        blocked = true
        reject(new Error('IndexedDB blocked while opening ' + name))
      }
      req.onupgradeneeded = (ev) => {
        if (blocked) return req.transaction.abort()
        try {
          onUpgrade(req.result, ev.oldVersion, req.transaction)
        } catch (err) {
          req.transaction.abort()
          reject(err)
        }
      }
      req.onsuccess = () => {
        const db = req.result
        if (blocked) return db.close()
        db.onversionchange = () => db.close()
        resolve(db)
      }
      req.onerror = () => reject(req.error)
    }),
  idbDelete = (name) =>
    new Promise((resolve, reject) => {
      const req = indexedDB.deleteDatabase(name)
      req.onsuccess = () => resolve()
      req.onerror = () => reject(req.error)
      req.onblocked = () =>
        reject(new Error('IndexedDB blocked while deleting ' + name))
    }),
  // Only IDB requests and microtasks may be awaited inside the transaction.
  idbTx = async (db, store_li, mode, fn, signal) => {
    signal?.throwIfAborted()
    const tx = db.transaction(store_li, mode),
      done = new Promise((resolve, reject) => {
        tx.oncomplete = resolve
        tx.onabort = () =>
          reject(
            signal?.reason ?? tx.error ?? new Error('IndexedDB tx aborted')
          )
      }),
      abort = () => {
        try {
          tx.abort()
        } catch (err) {
          if (err.name !== 'InvalidStateError') throw err
        }
      }
    signal?.addEventListener('abort', abort)
    try {
      const stores = store_li.map((name) => tx.objectStore(name)),
        [value] = await Promise.all([fn(stores, tx), done])
      return value
    } catch (err) {
      abort()
      await Promise.allSettled([done])
      throw err
    } finally {
      signal?.removeEventListener('abort', abort)
    }
  }
