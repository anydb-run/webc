# 模态弹出框（支持遮罩、关闭按钮与 Esc 关闭）

居中的毛玻璃模态浮层，支持自定义卡片内容、遮罩点击与 `Esc` 快捷键关闭。

## 使用示例

```js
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
- 可选配置对象 `{ cls = '', onClose = null, closable = true }`
  - `cls`：附加至根节点 `.Box` 的额外类名（如 `Wide` 宽弹窗）
  - `onClose`：弹窗关闭后的通知回调
  - `closable`：是否允许遮罩、关闭按钮及 `Esc` 关闭，默认 `true`
