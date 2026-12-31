# idb · IndexedDB 异步封装

零依赖的 IndexedDB Promise 工具与并发写入合并队列，供全文搜索与离线缓存等场景按需引用。

## 接口

- `idbAvailable()`：判断当前环境是否提供 `indexedDB`。
- `idbReq(req)`：将 `IDBRequest` 封装为 Promise。
- `idbOpen(name, version, onUpgrade)`：打开数据库并执行版本升级回调。
- `idbDelete(name)`：删除指定数据库。
- `idbTx(db, store_li, mode, fn)`：在单个事务内执行回调并等待提交完成。
- `queue.js` 默认导出 `pusher(get, put, merge)`：按键合并并发读写更新，返回 `[push, flush]`。
