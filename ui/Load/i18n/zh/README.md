# 加载提示与骨架屏

单独引入 `Load` 即可显示环形加载动画。页面已引入 `Lg` 时会沿用其配色和玻璃背景，也可以用 `--c-load` 设置环的颜色。组件自动适配减少动态效果的系统设置。

## 接入要点

把 `Load` 节点放入正在等待的区域，开始请求时设置容器的 `aria-busy`，结束后移除指示器并恢复该状态。按钮内使用 `Load Sm`，同时设置原生 `disabled`，由调用方控制何时恢复。

## 使用示例

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## 显示实际进度

已知总量时，引入 `Load/bar.js`。调用 `setProgress(已完成量 / 总量)` 更新进度，传入 `1` 后进度条淡出。填充区的高光和轨道的斜纹沿阅读方向移动，进度暂停更新时也能看出加载仍在继续。开启「减少动态效果」后只更新进度。

```js
import loadBar from './ui/Load/bar.js'
import { $attr } from './ui/dom/_.js'

const [setProgress, bar, drop] = loadBar(host)
$attr(bar, 'aria-label', '加载进度')
setProgress(0.75)
```

再次传入小于 `1` 的值即可重新显示。容器销毁时调用 `drop()` 释放进度条。

## 为表单和列表预留空间

演示默认持续显示一行骨架。拖动「骨架行数」可在 1 至 12 行之间切换。计时中调整行数不会重新计时，加载完成后调整行数会恢复持续显示。

拖动「模拟时长」可选择 0.5 至 10 秒，默认 3 秒。关闭「持续显示骨架」或点击「模拟加载」开始计时，再次点击会重新计时。加载完成后预览区保持原高。登录表单和账号列表的完整效果可在 [Auth](../Auth/) 中体验。

需要骨架时单独引入 `Load/skeleton.js`。它只在等待时创建节点，样式控制行高、间距和颜色。已缓存的内容会直接显示。骨架随使用它的视图一起加载，避免等待时再下载占位组件。

用 `skeleton(1)` 显示一行，`skeleton(2)` 显示两行。细条沿阅读方向从零缓慢伸到行末，淡出后从头循环。相邻行错开节奏。动画只表示正在等待。开启系统的「减少动态效果」后，骨架保持静止。

```js
import skeleton from './ui/Load/skeleton.js'
import { lazyView } from './ui/lazyMount/_.js'
import { loadDefault } from './ui/preload/_.js'

const loadForm = loadDefault(() => import('./form.js'))
const drop = lazyView(host, loadForm, (form) => form(host), {
  pending: skeleton(2, 'SkeletonForm')
})
```

`skeleton(rows, cls)` 的第二个参数可选，传入 `SkeletonForm` 可额外预留提交按钮。默认行高为 52 像素，间距为 14 像素，可分别用 `--skeleton-height` 和 `--input-gap` 调整。列表与占位区应共用最大高度。无法预知内容尺寸的操作可继续使用圆环。

## 样式类说明

- `.Load`：默认 `24x24px` 环形加载指示器
- `.Load.Sm`：紧凑 `16x16px` 行内或按钮尺寸指示器
- `.Load.Big`：`36x36px` 显眼加载指示器
- `.LoadBox` 在内容区域内居中显示加载动画，默认最小高度为 `120px`。
- `.LoadBox.LoadFloat` 在视口中间显示加载动画，适合弹窗代码尚未下载完、页面内还没有弹窗容器的阶段。它不拦截点击。
