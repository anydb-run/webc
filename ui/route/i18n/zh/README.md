# 轻量 History API 单页路由

基于浏览器 History API 的纯 JS 单页路由工具（仅适用于 Web 端，不适用于 Lynx），自动拦截同源相对链接并支持前进后退。

## 使用示例

```js
import { routeInit } from './ui/route/_.js'

const [go, unmount] = routeInit((path) => {
  renderPage(path)
})
```

## 导出接口

- `pathNorm(pathname)`：去除路径首尾多余斜杠并归一化
- `routeInit(onRoute, skip_li)`：监听 `popstate` 与站内 `<a>` 点击跳转（默认跳过 `/doc/`、`/ls/` 等静态路径前缀），返回 `[go, unmount]`
