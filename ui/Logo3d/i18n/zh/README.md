# 官网首页三维标志

支持平面轮廓描边、斜线剖面、陶瓷夹层液态注色、三维线框拉伸、主面液态注色，以及随后的斜切飞入、回弹悬停与点击重播的三维标志。通过 [Stage3d](../../../Stage3d/i18n/zh/README.md) 切换静态图与画布，基于 [wgpu](../../../wgpu/i18n/zh/README.md) 驱动 WebGPU 渲染，设备不可用或开启减弱动态效果时显示内置 SVG。

容器需同时声明 `Stage3d` 与 `Logo3d` 且画布作为首个子元素，通过样式指定容器宽度。后备 SVG 通过 JS `import` 传入 [Stage3d](../../../Stage3d/i18n/zh/README.md)，仅在减弱动态效果、WebGPU 不可用或出错时挂载。

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// 可选：同步驱动立体字标
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`：`host` 为带画布的容器，`companion` 为可选伴随组件（例如 [立体字标](../../../Word3d/i18n/zh/README.md)）。
- 同步传入字标时，主标题和简介同时起笔，空心基准线随书写延长。底稿在原位铺斜线，随后抬起较矮中层垫片与更高的无斜线空心上层骨架，再错峰注液并落回底稿。点击图标重播。文字总时长在 [动画时间表](../../js/timing.js) 的 `TITLE_DRAW` 调整，不改变图标飞入速度。
- 返回幂等卸载函数 `unmount()`，调用后停止循环、解绑指针并释放 GPU 资源。
