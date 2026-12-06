# 輕量 History API 單頁路由

基於瀏覽器 History API 的純 JS 單頁路由工具（僅適用於 Web 端，不適用於 Lynx），自動攔截同源相對連結並支援前進後退。

## 使用範例

```js
import { routeInit } from './ui/route/_.js'

const [go, unmount] = routeInit((path) => {
  renderPage(path)
})
```

## 匯出介面

- `pathNorm(pathname)`：移除路徑首尾多餘斜線並規範化
- `routeInit(onRoute, skip_li)`：監聽 `popstate` 與站內 `<a>` 點擊跳轉（預設跳過 `/doc/`、`/ls/` 等靜態路徑字首），回傳 `[go, unmount]`
