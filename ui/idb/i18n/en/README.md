# idb · IndexedDB Async Wrapper

A zero-dependency IndexedDB Promise utility and concurrent-write merge queue, for on-demand use in scenarios such as full-text search and offline caching.

## API

- `idbAvailable()`: Checks whether the current environment provides `indexedDB`.
- `idbReq(req)`: Wraps an `IDBRequest` as a Promise.
- `idbOpen(name, version, onUpgrade)`: Opens the database and executes the version-upgrade callback.
- `idbDelete(name)`: Deletes the specified database.
- `idbTx(db, store_li, mode, fn)`: Executes the callback within a single transaction and waits for commit to complete.
- `queue.js` exports `pusher(get, put, merge)` by default: merges concurrent read/write updates by key and returns `[push, flush]`.
