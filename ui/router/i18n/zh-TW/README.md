# 基於純陣列協議的客戶端 JSON 增量路由器

攔截同源站內連結，透過載入純陣列資料實現無刷新切頁，支援並發取消、記憶體快取、懸停預取、捲動位置記憶、404 原地切換與載入進度鉤子。

## 使用範例

```js
const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [tpl, mount], page_li) => mount(main_el, page_li),
  { main: 'main.SiteMain', prefetch: false }
)
```

## 參數與匯出

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：初始化路由器並回傳 `[go, curState, cacheClear, unmount]`
- 可選設定：`main`（主容器或選擇器，預設 `main.SiteMain`）、`skip_li`（跳過前綴）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- 狀態碼：`RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- 路由元組下標：`R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- 回傳元組下標：`RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
