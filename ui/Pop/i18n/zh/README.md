# 轻量玻璃态悬浮气泡提示组件

提示气泡可放在触发元素的上、下、左、右。鼠标悬停或键盘聚焦时显示，鼠标点击后移开即可隐藏。需要保持气泡可见或与内容交互时，调用 `setOpen(true)`，用完后调用 `setOpen(false)` 解除固定。

## 接入要点

需要两个渲染函数，分别创建触发区和气泡内容。二者都可返回清理函数。手动控制时用 `setOpen(true, cls)` 打开并附加状态样式，`setOpen(false)` 关闭，`unmount()` 释放两个区域。

## 使用示例

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## 参数与返回值

- `dom`：挂载宿主节点
- `triggerRender(trig)`：挂载触发区内容并可返回清理函数
- `popRender(tip)`：挂载气泡内容并可返回清理函数
- `pos`：弹出方向，支持 `'top'`、`'bottom'`、`'left'`、`'right'`，默认 `'top'`。使用 `'start'` 或 `'end'` 时，气泡跟随页面的书写方向自动换边。
- `cls`：附加至根节点的额外类名
- 返回 `[setOpen, unmount]`：`setOpen(open, extra_cls)` 用于受控开关及附加状态类（如 `'Done'`），`unmount()` 用于卸载清理
