# 零重新載入 SSG 頁面軟跳轉與孤島生命週期

基於 `ui/link` 與 Fetch + DOMParser 的漸進式增強 PJAX 引擎（僅適用於 Web 端）：自動擷取同源目標 HTML、同步標頭樣式與按需模組腳本、卸載舊頁面孤島並掛載新頁面孤島。

## 使用範例

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## 匯出介面與設定常數

- `pjaxInit(conf_li)`：依 `[[PJAX_XXX, val], ...]` 傳入設定（`PJAX_MAIN`、`PJAX_SKIP`、`PJAX_SWAP`、`PJAX_DONE`、`PJAX_CACHE`），回傳 `[go, unmount]`
- `pjaxHook(key, mountFn)`：跨多入口 Bundle 冪等註冊頁面孤島掛載回調 `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`：以程式化方式觸發站內無重新載入跳轉
