# 站內無刷新攔截與外鏈新視窗開啟

面向瀏覽器端的純 JS 連結分類與點擊攔截工具，同源 HTML 連結交由路由或 PJAX 無刷新接管，外鏈自動設定新視窗開啟（僅適用於 Web 端）。

## 使用範例

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## 匯出介面

- `selfLink(a, e, skip_li)`：同源 HTML 連結阻止預設跳轉並回傳 `[url, same_doc, hash]`（外鏈自動補齊 `target="_blank"` 與 `rel="noopener noreferrer"` 並回傳 `null`）
- `linkBind(root, onNav, skip_li)`：在容器上代理 `click` 事件，回調簽名為 `(url, same_doc, hash, link)`，回傳解除綁定函式
- `DEFAULT_SKIP_LI`：預設跳過的靜態資源前綴清單（`/static/`、`/ls/`、`/font/` 等）
