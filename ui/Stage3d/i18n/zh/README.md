# 三维画布与静态后备图

默认直接启动 WebGPU，不渲染占位图，也不设超时等待。仅在减弱动态效果、WebGPU 不可用、初始化或绘制失败、以及设备丢失时，由 JS 动态挂载 `<img class="StageFallback">`，首帧恢复后自动移除。

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`：通过 JS `import` 引入的静态后备 SVG 地址。CSS 不再使用 `::before` 或 `--stage-image`。

- `poseMake()`：创建本实例的动画状态。
- `render(device, canvas, pose)`：异步返回 `[draw, stop, drop]`。无法提交画面时 `draw(force, rect)` 返回 `false`；`drop()` 可在静止期释放临时渲染附件。
- `animate(host, pose, frame, hide, connect)`：绑定驱动循环与输入并返回清理函数。`frame(force, rect, idle)` 返回假值时本帧返回 `SKIP`，静止帧返回 `STOP`；`hide?.()` 用于离开视口、隐藏页面或减弱动态效果时同步复位。
- `companion`：可选伴随画布（例如 [立体字标](../../../Word3d/i18n/zh/README.md)），接收 `(device, host, pose)` 并返回 `[sync, release, reset, connect, rest]`（末两项可省略）。伴随画布失败时不影响主动画继续运行。
- 首次挂载若开启减弱动态效果，组件不请求设备，待恢复动态效果后再初始化。设备不可用、初始化失败、绘制异常或设备丢失时保留静态图，不自动重试。
- 返回幂等卸载函数 `unmount()`，异步初始化途中卸载也不会再启动循环。

## 按需加载场景

在首页视图中从 `Stage3d/lazy.js` 导入 `lazyStage`。将绘制器、网格和着色器的导入放进场景模块，默认导出接收容器、返回卸载函数的挂载函数。视图提前引入静态布局样式。

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

浏览器未提供 WebGPU 或用户开启减弱动态效果时，只显示后备图。恢复动态效果后开始加载场景。导入失败时保留后备图，卸载后完成的导入不会启动动画。
