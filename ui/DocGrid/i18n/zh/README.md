# 响应式文档三栏与双栏布局骨架

纯样式响应式栅格系统，提供标准文档三栏（`.DocGrid`）与组件演示双栏（`.Col2`）排布规范。

## 使用示例

```js
import './ui/DocGrid/_.js'

const grid = $div('DocGrid WideSide')
```

## 样式类说明

- `.DocGrid`：桌面端三栏布局（`240px` 侧栏 + `900px` 正文 + `220px` 目录），窄屏自动折叠右侧 `.Toc` 并收拢为单栏
- `.DocGrid.NoSide`：无左侧导航时的两栏布局
- `.DocGrid.WideSide`：加宽左侧栏（`252px`，适合时间线卡片目录），`860px` 以下收拢为单栏
- `.Col2`：双栏等宽分栏容器（配合 `.Col` 子列使用），`900px` 以下收拢为单栏
