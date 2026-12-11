# 基于纯数组协议的客户端 JSON 增量路由器

拦截同源站内链接，通过加载纯数组数据实现无刷新切页，支持并发取消、内存缓存、悬停预取、滚动位置记忆、404 原地切换与加载进度钩子。

## 使用示例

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

## 参数与导出

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：初始化路由器并返回 `[go, curState, cacheClear, unmount]`
- 可选配置：`main`（主容器或选择器，默认 `main.SiteMain`）、`skip_li`（跳过前缀）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- 状态码：`RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- 路由元组下标：`R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- 返回元组下标：`RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
