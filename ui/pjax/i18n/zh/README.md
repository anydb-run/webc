# 零刷新 SSG 页面软跳转与孤岛生命周期

基于 `ui/link` 与 Fetch + DOMParser 的渐进增强 PJAX 引擎（仅适用于 Web 端）：自动拉取同源目标 HTML、同步头部样式与按需模块脚本、卸载旧页面孤岛并挂载新页面孤岛。

## 使用示例

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## 导出接口与配置常量

- `pjaxInit(conf_li)`：按 `[[PJAX_XXX, val], ...]` 传入配置（`PJAX_MAIN`、`PJAX_SKIP`、`PJAX_SWAP`、`PJAX_DONE`、`PJAX_CACHE`），返回 `[go, unmount]`
- `pjaxHook(key, mountFn)`：跨多入口 Bundle 幂等注册页面孤岛挂载回调 `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`：以编程方式触发站内无刷新跳转
