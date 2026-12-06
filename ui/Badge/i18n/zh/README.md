# 计数徽章与状态药丸样式

纯样式极简药丸徽章（`.Badge`），默认等宽数字排版，内置常规、主色、成功与警示语义变体。

## 使用示例

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## 样式类说明

- `.Badge`：基础灰色圆角计数药丸，启用 `tabular-nums` 等宽数字
- `.Badge.Main`：主蓝色轻透状态标签
- `.Badge.Ok`：绿色轻透正向标签
- `.Badge.Err`：红色轻透警示标签
