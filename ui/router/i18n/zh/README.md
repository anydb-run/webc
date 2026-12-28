# 客户端路由与页面切换

用四个必需函数初始化路由。配置可选行为后，调用 `mount(main)` 绑定主容器，开始拦截站内链接。

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## 四个必需函数

- `routeParse(pathname, hash)` 返回 `[lang, out, hash, canonicalPath?]`，依次为语言、页面标识、锚点和规范路径。
- `pageLoad(lang, out, signal)` 获取页面数据，返回 `[RT_OK, page_li, side_li?]`。找不到页面时返回 `[RT_NOT_FOUND, page_li]`，网络失败返回 `[RT_NET_ERR, err]`。
- `viewLoad(page_li, is_nf, signal)` 加载视图模块，`is_nf` 表示是否为 404 页面。
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` 挂载视图，可返回本页的卸载函数。

## 可选行为

- `setKeepScroll(['ui/index'])` 按页面标识指定要记住滚动位置的列表。离开时按路径和查询参数保存位置，普通链接返回时在视图挂载后立即恢复。带锚点的链接优先定位到目标，浏览器前进和后退仍恢复离开时的位置。
- `setSkip(prefix_li)` 设置跳过的路径前缀。`setHashRoute(true)` 用于离线锚点路由。`setCache(false)`、`setPrefetch(false)` 分别关闭页面缓存和悬停预取。
- `setOnStart(fn)` 在请求前执行 `fn(url)`，可返回停止加载指示的函数。`setInitialCleanup(fn)` 提供初始页面的卸载逻辑。
- `setOnSwap(fn)` 在视图替换前执行 `fn(page_li, side_li, route_li, is_nf, signal)`。`setOnDone(fn)` 在完成后执行 `fn(url, canonicalPath, hash, is_nf)`。`setOnError(fn)` 接收 `fn(url, err)`。

## 页面操作

`go(url, force?)` 发起导航，`curState()` 读取当前位置，`cacheClear()` 清空缓存。离开应用时调用 `unmount()`，中止在途请求、移除监听并卸载当前页面。
