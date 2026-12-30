# mermaid 轻量流程图渲染

零依赖、纯函数、面向摇树优化的 Mermaid 流程图转 SVG 组件，供 `ui/Md` 在页面包含 `mermaid` 代码块时按需动态加载。

## 用法

```js
import mermaid, { isFlowchart } from '@webc.site/ui/mermaid.js'

if (isFlowchart(src)) {
  const svg = mermaid(src)
}
```

## 特性

- 零运行时依赖，无 DOM 依赖，浏览器与 SSR 环境均可同步执行
- 按模块拆分，`isFlowchart` 单独引入无解析与布局开销
- 支持 `TD`、`TB`、`BT`、`LR`、`RL` 方向与嵌套 `subgraph` 局部方向
- 支持矩形、圆角、胶囊、数据库圆柱、菱形、圆形、子流程节点以及实线、虚线、粗线与双向箭头
- 采用内联几何箭头，避免同页多图 `<defs>` 标识冲突
- 通过 CSS 变量与 `color-mix()` 自动适配站点主题色（`--c-txt`、`--c-sub`、`--c-main` 与 `--mmd-*`）
- 严格过滤 `style` 与 `classDef` 属性，防止不安全 CSS 与 HTML 注入
