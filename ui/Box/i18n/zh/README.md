# 模态弹出框（支持遮罩、关闭按钮与 Esc 关闭）

用于居中的毛玻璃模态浮层，支持自定义卡片内容与关闭回调。

## 使用示例

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, '提示内容')
  $add(card, title)
  return () => {}
})
```

## 参数说明

- `render(card, boxClose)`：挂载弹窗内容并可返回清理闭包
- `dom`：挂载目标容器，默认使用 `$root()`
- `cls`：附加至根节点 `.Box` 的额外类名（如 `Wide` 宽弹窗）
- `onClose`：弹窗关闭后的通知回调
- `closable`：是否允许遮罩、右上角按钮及 `Esc` 关闭，默认 `true`
