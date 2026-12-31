# 异步模块挂载与重试加载器

异步等待时显示 [Load](../Load/)，同步返回时直接渲染。失败时显示重试按钮。卸载后，迟到的结果会被忽略。

## 接入要点

必需参数是宿主和 `loader(signal)`。加载器返回模块，模块的默认函数接收宿主并可返回卸载函数。加载成功或显示重试按钮后都会执行可选的 `onReady()`。`errTextGet()` 提供重试文案。调用卸载函数后，迟到的模块不会再挂载。

## 使用示例

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => '加载失败，点击重试'
)
```

## 参数与返回值

- `host`：挂载容器节点
- `loader`：返回模块或 Promise 的加载函数 `() => import(...)`，需默认导出 `(dom) => unmount`
- `onReady`：可选完成回调（成功挂载或渲染重试按钮后触发）
- `errTextGet`：可选失败文案读取函数 `() => string`
- 返回 `unmount()` 清理函数，取消未完成加载并卸载已挂载子视图

## 同时加载模块和数据

`lazyView(host, load, render, options?)` 在专用容器中显示等待状态。每次尝试都会把新的 `AbortSignal` 传给 `load`。成功后调用 `render(result)`，它可以返回清理函数。可选设置包括重试按钮回调 `failed(button, host)`、完成回调 `onReady()` 和等待视图 `pending(host, target)`。`target` 指定标记忙碌状态的节点。

在 [Box](../Box/) 的渲染回调里调用 `lazyDialog(card, load, render, failed?)`，会立即聚焦弹窗并标记 `aria-busy`。将返回的清理函数交给弹窗，关闭时即可取消请求。

```js
const loadDetail = loadDefault(() => import('./detail.js'))
const close = Box((card) =>
  lazyDialog(
    card,
    loadGroup([loadDetail, readDetail]),
    ([detail, data]) => detail(card, data)
  )
)
```

## 在现有内容中按需挂载

用 `lazySlot(host, un_li, load, render, pending?)` 将等待提示和重试按钮放在临时节点中，保留同一容器里的其他内容。渲染完成后自动移除临时节点。将子视图的清理函数放入 `un_li`，离开页面时一起释放。

`lazyGroup(host, un_li, load_li, render, pending?)` 同时启动多项任务，仅显示一个等待提示，按传入顺序交给 `render`。某项失败后可整组重试。用 [loadCached](../preload/) 保存已成功的模块，数据请求仍使用本次的取消信号。

这些接口的 `pending` 默认显示圆环。固定行数的表单可传入 [骨架屏](../Load/) 返回的函数，它接收容器和忙碌状态的目标节点，返回加载完成时要移除的节点。附加内容可以传入 `null`，只在出错时显示重试按钮。
