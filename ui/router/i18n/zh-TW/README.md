# 客戶端路由與頁面切換

使用四個必要函式初始化路由。設定可選行為後，呼叫 `mount(main)` 綁定主容器，開始攔截站內連結。

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## 四個必要函式

- `routeParse(pathname, hash)` 回傳 `[lang, out, hash, canonicalPath?]`，分別為語言、頁面識別、錨點與規範路徑。
- `pageLoad(lang, out, signal)` 取得頁面資料，回傳 `[RT_OK, page_li, side_li?]`。找不到頁面時回傳 `[RT_NOT_FOUND, page_li]`，網路失敗時回傳 `[RT_NET_ERR, err]`。
- `viewLoad(page_li, is_nf, signal)` 載入檢視模組，`is_nf` 表示是否為 404 頁面。
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` 掛載檢視，可回傳本頁的解除掛載函式。

## 可選行為

- `setKeepScroll(['ui/index'])` 依頁面識別指定要記住捲動位置的清單。離開時依路徑與查詢參數儲存位置，一般連結返回時會在檢視掛載後立即恢復。有錨點的連結會優先定位到目標，瀏覽器前進與後退時仍會恢復離開時的位置。
- `setSkip(prefix_li)` 設定要跳過的路徑前綴。`setHashRoute(true)` 用於離線錨點路由。`setCache(false)`、`setPrefetch(false)` 分別關閉頁面快取與懸停預載。
- `setOnStart(fn)` 在請求前執行 `fn(url)`，可回傳停止載入指示的函式。`setInitialCleanup(fn)` 提供初始頁面的解除掛載邏輯。
- `setOnSwap(fn)` 在檢視替換前執行 `fn(page_li, side_li, route_li, is_nf, signal)`。`setOnDone(fn)` 在執行完成後執行 `fn(url, canonicalPath, hash, is_nf)`。`setOnError(fn)` 接收 `fn(url, err)`。

## 頁面操作

`go(url, force?)` 發起導航，`curState()` 讀取目前位置，`cacheClear()` 清空快取。離開應用程式時呼叫 `unmount()`，中止進行中的請求、移除監聽並解除掛載目前頁面。
