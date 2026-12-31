# preload 模块预加载

`preload(loader)` 返回 `[load, peek]`。首次调用 `load()` 才开始加载，同一模块的并发调用共用一个 Promise。失败后下次调用重新加载。`peek()` 同步返回已加载的模块，尚未完成时返回 `undefined`。

`onIntent(button, load)` 在指针进入、按下或键盘聚焦时预加载，返回解除监听函数。建议只预加载模块，等用户点击后再请求业务数据，并用 `lazyView` 或 `lazyDialog` 显示等待和重试。

## 参数与导出

- `loadCached(loader)` 返回一个加载函数。首次调用和并发调用共享同一个 Promise，成功后同步返回缓存值，失败后可重试。适合需要同步挂载已加载组件的场景。
- `loadDefault(() => import('./view.js'))` 缓存模块的默认导出，适合按需加载视图。
- `loadGroup(load_li)` 返回接收 `AbortSignal` 的加载函数。每次调用时并行执行各项任务，按原顺序返回结果。全部命中同步缓存时直接返回数组，否则返回 Promise。可选项传 `false` 或 `undefined` 占位。
- `isPending(value)` 判断结果是否需要等待。
- `loadOnce(loader)` 只返回加载函数，适合不需要同步读取结果的按钮和弹窗。并发调用共用同一个 Promise，失败后可以重试。
- `preload(loader)`：`loader()` 返回 Promise 或可等待的模块导入结果。`load()` 返回共享的加载 Promise，加载失败会清空缓存供下次重试，`peek()` 返回已完成的模块。
- `onIntent(el, load)`：监听 `el` 的 `pointerenter`、`pointerdown` 和 `focus` 事件并调用 `load()`，返回解除监听的函数。事件触发时忽略加载错误，正式加载仍可再次调用 `load()` 并处理错误。

## 组合模块与数据

只缓存可复用的模块。每次打开、切换语言或重试时，用本次请求的信号读取数据。

```js
const loadList = loadDefault(() => import('./list.js')),
  load = loadGroup([loadList, (signal) => readItems(signal)])

const drop = lazyView(host, load, ([list, items]) => list(host, items))
```
