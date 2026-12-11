# 响应式文档与页面对齐布局骨架

纯样式响应式栅格系统，复用 `Lg` 布局令牌提供 `.PageW` 最大宽度对齐外框、三栏文档（`.DocGrid`）与双栏演示（`.Col2`）排布规范。

## 使用示例

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## 样式类说明

- `.PageW`：复用 `--w-max`（默认 `1360px`）与 `--pad-x`，与 `.Nav` 保持左右像素级对齐（侧栏等内容无需再做负外边距补偿）
- `.DocGrid`：三栏撑满 `.PageW`（`--w-side` + `minmax(0, 1fr)` + `--w-toc`），窄屏自动折叠右侧 `.Toc` 并收拢为单栏
- `.DocGrid.NoSide`：无左侧导航时的两栏布局
- `.DocGrid.NoToc`：无右侧目录时释放右列，允许主文区利用剩余宽度（支持与 `.WideSide`、`.NoSide` 组合）
- `.DocGrid.WideSide`：加宽左侧栏（`--w-side-wide`，适合时间线卡片目录），`860px` 以下收拢为单栏
- `.Col2`：双栏等宽分栏容器（配合 `.Col` 子列使用），`900px` 以下收拢为单栏
