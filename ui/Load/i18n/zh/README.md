# 纯 CSS 加载动画

基于 `Lg` 设计令牌实现的纯样式轻量环形加载动画组件，默认采用克制中性灰阶色调（可通过 `--c-load` 覆写），自动适配降敏动画设置，无任何 JS 运行时导出。

## 使用示例

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## 样式类说明

- `.Load`：默认 `24x24px` 环形加载指示器
- `.Load.Sm`：紧凑 `16x16px` 行内或按钮尺寸指示器
- `.Load.Big`：`36x36px` 显眼加载指示器
- `.LoadBox`：居中占位容器（默认最小高度 `120px`），常用于异步内容挂载前占位
