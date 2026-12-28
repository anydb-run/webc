# 轻量 WebGPU 运行时原语

面向 WebC 3D 资产的轻量 WebGPU 运行时原语。纯 JS 模块，无样式无演示，支持按文件直接导入与摇树优化。目录按职责分为三层：根层核心运行时、`geo/` 几何与路径、`draft/` 制图、色板与着色器片段。

## 核心运行时（根层）

- `_.js`：导出 `mount(host, init)`（管理适配器、设备、设备丢失、异步保活、`onLeave` 安全网与幂等卸载）与 `observe(host, onState)`（统一监听视口可见性、页面隐藏、缩放与减弱动态效果）
- `scope.js`：导出后进先出的资源作用域工厂，返回 `[own, slot, dispose, guard]`，统一处理异步初始化失败回滚、可变单资源槽位替换释放与卸载后新资源立即销毁
- `loop.js`：导出驱动循环与 `READY`、`SKIP`、`STOP`、`NEXT` 常量，统一管理 `requestAnimationFrame`、休眠定时器唤醒、减弱动态效果暂停（可通过 `pause_reduced` 显式关闭）与就绪状态切换
- `point.js`：导出 `pointHost`、`pointDoc`、`ndcOf` 与 `pointNdc`，基于 `dom/point.js` 复用全局指针事件，每帧合并为单次布局读取并统一处理失焦、离开与视口变化复位
- `gpu.js`：导出 `SAMPLES`、`DEPTH`、`INDEX_FORMAT`、`STRIDE`、`OVER`、`bufferMake`（传字节数时只分配，传数据时同时上传）、`frameMake`（共享绑定 0 的 uniform 与单次提交）、`attachMake`、`textureMake`（上传失败自动销毁纹理）、`canvasRelease`（归零临时二维画布以促使 WebKit 及时回收）、`pixelScale`、`dirtySync`、`canvasSize` 与 `contextInit`
- `pipeline.js`：导出 `ADDITIVE`、`solidPipeline`（多重采样深度管线）、`flatPipeline`（无缓冲单采样平面管线）与 `quadPipeline`（单采样粒子/全屏三角带管线，不透明输出传 false 关闭混合）
- `solid.js`：封装单索引网格（合并为单个 `GPUBuffer`）与单 uniform 块的多重采样渲染通道，内部通过 `scope.js` 保证初始化回滚与幂等释放，返回 `[draw, stop, drop]`
- `target.js`：纯二维画布用 `flatTarget`，不分配深度附件。三维画布管理可复用的颜色和深度附件，单采样时直接写入画布，只分配深度附件，进入平面阶段或尺寸变化时自动释放重建，分配失败时自动回滚已建附件
- 节点离屏与页面卸载组合监听 `onDetach`、`onLeave` 见 [dom](../../../dom/i18n/zh/README.md) 的 `detach.js`

## 几何与路径（`geo/`）

- `geo/strip.js`：通过退化三角形拼接三角带，规避 Safari 遇到 `0xffff` 重启索引丢弃整次绘制的问题
- `geo/svgPath.js`：导出 `strokePath`、`tracePath`、`contourSpans` 与 `extrudeRibs`，供三维线框叠加层复用轮廓描边与挤压连线
- `geo/pen.js`：导出 16×16 十六进制笔顺路径投影与相邻笔画重叠区间计算 `writingSpan(from, to)`

## 制图与着色器片段（`draft/`）

- `draft/_.js`：统一导出共享制图时长 `DRAFT_DURATION`、`SPACER_RATIO`、`ASSEMBLY_TILT`、`ASSEMBLY_YAW`、`obliqueOffset`、`draftTrack`、共享挤出曲线（`EXTRUDE_START`、`EXTRUDE_END`、`EXTRUSION`）、液面波纹（`MENISCUS`）、亚像素斜线（`HATCH`）、薄夹层着色（`SPACER`）、描边（`PEN`）、分析线段（`SEGMENT`）、十字坐标轴（`AXES`）、工程网格（`GRID`）、液面填充（`LIQUID_FILL`）、接触暗影（`CONTACT_SHADOW`）与贴合窄收边（`SEAM_FADE`）
- `draft/stack.js`：导出纯计算叠压函数 `stackPress`，按自上而下顺序计算 `[lower, upper, cap, impact]` 净间距与阻尼接触冲击，供三维徽标与文字压合复用
- `draft/letter.js`：统一字标与立体文字的参数偏移（`YAW` 至 `PALETTE`）、`paramsMake()`、`wordTheme()` 与 `themeApply()`，以及波浪、聚焦与错峰常量
- `draft/enamel.js`：导出共享字面着色、剖面线与抬升 WGSL 片段，供 [立体字标](../../../Word3d/i18n/zh/README.md) 与 [立体文字](../../../Text3d/i18n/zh/README.md) 复用
- `draft/wgsl.js`：导出共享着色器片段 `ROTATE` 与 `BAND`
- 动画进度、弧度常量和跟随函数见 [ease](../../../ease/i18n/zh/README.md)，从 `../ease/_.js` 按需导入
