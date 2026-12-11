# router

基于纯数组协议的客户端 JSON 增量路由器，复用 `ui/link` 拦截同源站内链接，支持并发取消、LRU 缓存、悬停预取、滚动记忆、404 原地切换与幂等卸载。

## 接口

- 配置键常量：`RT_MAIN`、`RT_SKIP`、`RT_CACHE`、`RT_PREFETCH`、`RT_ON_SWAP`、`RT_ON_DONE`、`RT_ON_ERR`、`RT_INIT_UN`
- 加载状态常量：`RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- 路由解析元组下标：`R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- 返回元组下标：`RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt_li = []) => [go, curState, cacheClear, unmount]`

## 示例

```js
import {
  RT_MAIN,
  RT_OK,
  RT_NOT_FOUND,
  routeInit
} from './ui/router/_.js'

const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [render, mount], page_li) => {
    main_el.innerHTML = render(page_li)
    return mount(main_el, page_li)
  },
  [[RT_MAIN, 'main.SiteMain']]
)
```
