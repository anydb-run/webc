# 异步模块挂载与重试加载器

加载时立即显示 [Load](../Load/)，失败时显示重试按钮。卸载后，迟到的结果会被忽略。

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
- `loader`：返回 Promise 的模块加载函数 `() => import(...)`，需默认导出 `(dom) => unmount`
- `onReady`：可选完成回调（成功挂载或渲染重试按钮后触发）
- `errTextGet`：可选失败文案读取函数 `() => string`
- 返回 `unmount()` 清理函数，取消未完成加载并卸载已挂载子视图

## 同时加载模块和数据

`lazyView(host, load, render, failed?, onReady?, target?)` 在专用容器中显示等待状态。每次尝试都会把新的 `AbortSignal` 传给 `load`。成功后调用 `render(result)`，它可以返回清理函数。需要自定义重试按钮时传入 `failed(button, host)`。`target` 指定标记忙碌状态的节点。

在 [Box](../Box/) 的渲染回调里调用 `lazyDialog(card, load, render, failed?)`，会立即聚焦弹窗并标记 `aria-busy`。将返回的清理函数交给弹窗，关闭时即可取消请求。

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```
