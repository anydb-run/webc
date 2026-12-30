# 将 Mermaid 流程图转换为 SVG

浏览器和服务端都能直接生成流程图，无需访问页面元素。Markdown 组件 `Md` 遇到 `mermaid` 代码块时才加载渲染器。

```js
const svg = mermaid(`flowchart TD
  subgraph api["接入层"]
    direction LR
    A["网关<br>9000"] --> B["服务"]
  end
  B ==>|写入| C[("存储")]`)
```

- `mermaid(src)` 同步返回 SVG 字符串。图表类型不支持或没有节点时返回空字符串，`Md` 保留原代码块。
- `isFlowchart(src)` 只检查 `flowchart` 或 `graph` 声明，单独引入时不加载布局和绘制代码。
- 如需读取节点坐标，可依次调用 `parseFlow(src)`、`layoutGraph(parsed)` 和 `renderSvg(layout)`。解析失败时 `parseFlow` 返回 `null`。

## 布局

- 支持 `TD`、`TB`、`BT`、`LR`、`RL`。嵌套分组可用 `direction` 单独指定方向。
- 分组标题位于边框上方，左侧短线与边框对齐。跨层连线从中间层外侧绕行。窄屏下可在 `Md` 图内横向滚动。
- 节点可用 `<br>` 或 `\n` 换行。首行显示名称，后续行以较小字号显示说明。
- 支持矩形、圆角矩形、胶囊、圆柱、菱形、圆形和子流程节点，以及实线、虚线、粗线和双向箭头。

## 配色

最外层分组透明，嵌套分组浅灰，节点和连线标签为白底。默认不使用阴影。

- `--mmd-border` 统一控制分组和节点边框。
- `--mmd-accent` 控制标题短线、粗线及其标签，默认沿用站点主色 `--c-main`。`--mmd-line` 控制普通连线。
- `--mmd-fg` 和 `--mmd-sub` 分别控制主要文字与说明文字。连线标签使用半粗体，边框与文字同色，粗线标签用主色，普通标签用说明文字色。
- `--mmd-group` 控制嵌套分组底色，`--mmd-card` 控制节点和标签底色。可用 `--mmd-node` 单独指定节点底色。
- 图中用 `style` 或 `classDef` 指定的节点配色优先于默认样式。
