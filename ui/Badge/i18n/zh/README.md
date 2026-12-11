# 计数徽章与状态药丸样式

纯样式玻璃微型药丸徽章（`.Badge`），与 `.BtnC`/`.BtnP` 共用玻璃面（`--bg-ctl`）、发丝边框与柔和阴影，默认等宽数字排版，内置常规、主色、成功与警示语义变体。

## 使用示例

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## 样式类说明

- `.Badge`：基础玻璃计数药丸（`20px` 高），启用 `tabular-nums` 等宽数字
- `.Badge.Main`：主色描边文字标签
- `.Badge.Ok`：绿色描边文字标签
- `.Badge.Err`：红色描边文字标签
