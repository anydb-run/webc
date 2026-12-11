# 异步模块挂载与重试加载器

纯 JS 异步沙箱挂载工具，挂载期间自动展示纯 CSS [Load](../Load/) 加载动画，并处理动态 `import()` 的竞态取消、错误捕获与点击重试按钮渲染，在卸载时自动回收子模块生命周期。

## 使用示例

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  {
    onReady: () => {},
    errTextGet: () => '加载失败，点击重试'
  }
)
```

## 参数与返回值

- `host`：挂载容器节点
- `loader`：返回 Promise 的模块加载函数 `() => import(...)`，需默认导出 `(dom) => unmount`
- 可选配置对象 `{ onReady = null, errTextGet = null }`：完成回调（成功挂载或渲染重试按钮后触发）与失败文案读取函数 `() => string`
- 返回 `unmount()` 清理函数，取消未完成加载并卸载已挂载子视图
