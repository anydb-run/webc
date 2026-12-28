# 站内无刷新拦截与外链新窗口打开

面向浏览器端的纯 JS 链接分类与点击拦截工具，同源 HTML 链接交由路由接管，外链自动设置新窗口打开（仅适用于 Web 端）。

## 接入要点

容器内有多个动态链接时只绑定一次 `linkBind(root, onNav)`。`onNav` 接收目标地址、是否同页、锚点和原始链接。已由 [路由](https://webc.site/zh/ui/router) 接管的页面无需重复绑定。卸载容器时执行返回的解绑函数。

## 使用示例

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## 导出接口

- `selfLink(a, e, skip_li?, local?)`：同源 HTML 链接阻止默认跳转并返回 `[url, same_doc, hash]`（外链自动补齐 `target="_blank"` 与 `rel="noopener noreferrer"` 并返回 `null`）
- `linkBind(root, onNav, skip_li?, local?)`：在容器上代理 `click` 事件，回调签名为 `(url, same_doc, hash, link)`，返回卸载函数
- `DEFAULT_SKIP_LI`：默认跳过的静态资源前缀列表（`/static/`、`/ls/`、`/font/` 等）
- `local` 默认为 `false`。本地文件预览时传 `true` 可拦截同协议的根路径和锚点链接。
