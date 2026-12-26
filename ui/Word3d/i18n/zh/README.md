# 与图标同步的立体字标

与主图标共用 WebGPU 设备、指针输入和帧循环。字标与简介同步逐笔描线，先在二维底稿上铺斜线；底稿留在原位，中层垫片与更高的上层立体框架以空心骨架抬起，随后错峰缓慢注液。实体落回原位时底稿淡出。悬停或轻点任一行，两行相同位置一起起伏，图标随之偏转。

```pug
.HeroRow
  .Stage3d.Logo3d.HeroMark(aria-hidden="true")
    canvas
  .H1
    h1.Stage3d.Word3d
      canvas(aria-hidden="true")
      span WebC
    .Brief= t.brief
```

```js
import word_svg from '../../ui/Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../../ui/Logo3d/js/const.js'

const unmount = Logo3d(mark, Word3d(track, word_svg, WORD_THEME))
```

在父容器上只设置 `--hero-aspect`（视框宽高比）。字标 SVG 源码通过 `?raw` 在 JS 中导入，配色与线宽通过 `theme` 参数传入，不再使用 `--hero-word`。标题与简介排版见 [Hero](../../../Hero/i18n/zh/README.md)。

- SVG 字形要求：全部字母从左到右并入同一条路径，字腔紧跟外轮廓，仅用绝对坐标 `M/L/H/V/Q/Z` 并闭合，水平范围互不重叠。使用 0%、55%、100% 三色纵向渐变；第一次 `<use>` 用 `y` 指定挤压厚度与侧壁色，第二次绘制字面，颜色均用六位十六进制。
- 同步函数 `track(out, pose)`：写入 [字标参数](../../../wgpu/draft/letter.js) 定义的偏移量，返回 [立体简介](../../../Text3d/i18n/zh/README.md) 进度（0 到 1）。
- [成形进度](../../js/form.js) 默认调用 `form(out, t)`，其中 `t` 是从 0 到 1 的总进度。需要跟随图标装配或拆卸时调用 [装配函数](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` 与 `assembly(out, time, paper, written = 1)`。`assembly` 返回 `FORM`，直接传给简介即可同步书写，`written` 指定写完时刻。
- `HATCH` 控制底稿斜线进度，`GAP` 与 `SPACER` 控制中层垫片间距与注液，`FRAME` 控制无斜线上层空心骨架厚度，`FILL` 控制主液面，`LAYER` 控制字面与底稿的距离。[投影参数](../../js/projection.js) 中的 `CLEARANCE` 只增加主标题的悬浮高度，单位为字高。
- `SWEEP` 控制折面传播。`PULL`、`DUST` 与 `CLOCK` 控制靠近图标一侧的受力与颗粒，静止时归零。
- 字标与立体简介支持并行初始化，参数稳定后停止提交；关闭动态效果、离开视口或设备丢失时恢复隐藏字形与完整简介。
