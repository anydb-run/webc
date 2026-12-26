# 站內無刷新攔截與外鏈新視窗開啟

針對瀏覽器端的純 JS 連結分類與點擊攔截工具，同源 HTML 連結交由路由接管，外部連結自動設定在新視窗開啟（僅適用於 Web 端）。

## 接入要點

容器內有多個動態連結時，只需綁定一次 `linkBind(root, onNav)`。`onNav` 接收目標位址、是否同頁、錨點與原始連結。已由 [路由](https://webc.site/zh/ui/router) 接管的頁面無需重複綁定。卸載容器時執行返回的解綁函式。

## 使用範例

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## 匯出介面

- `selfLink(a, e, skip_li?, local?)`：同源 HTML 連結阻止預設跳轉並返回 `[url, same_doc, hash]`（外部連結自動補齊 `target="_blank"` 與 `rel="noopener noreferrer"` 並返回 `null`）
- `linkBind(root, onNav, skip_li?, local?)`：在容器上代理 `click` 事件，回調簽名為 `(url, same_doc, hash, link)`，返回卸載函式
- `DEFAULT_SKIP_LI`：預設跳過的靜態資源前綴清單（`/static/`、`/ls/`、`/font/` 等）
- `local` 預設為 `false`。本機檔案預覽時傳 `true` 可攔截同協定的根路徑與錨點連結。
