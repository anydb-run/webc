# 站内无刷新拦截与外链新窗口打开

面向浏览器端的纯 JS 链接分类与点击拦截工具，同源 HTML 链接交由路由或 PJAX 无刷新接管，外链自动设置新窗口打开（仅适用于 Web 端）。

## 使用示例

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## 导出接口

- `selfLink(a, e, { skip_li = DEFAULT_SKIP_LI })`：同源 HTML 链接阻止默认跳转并返回 `[url, same_doc, hash]`（外链自动补齐 `target="_blank"` 与 `rel="noopener noreferrer"` 并返回 `null`）
- `linkBind(root, onNav, { skip_li = DEFAULT_SKIP_LI })`：在容器上代理 `click` 事件，回调签名为 `(url, same_doc, hash, link)`，返回卸载函数
- `DEFAULT_SKIP_LI`：默认跳过的静态资源前缀列表（`/static/`、`/ls/`、`/font/` 等）
