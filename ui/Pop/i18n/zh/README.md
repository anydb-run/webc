# 轻量玻璃态悬浮气泡提示组件

围绕触发元素挂载上下左右四向悬浮提示气泡，悬停、聚焦或受控激活时平滑显现。

## 使用示例

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  { pos: 'top' }
)
```

## 参数与返回值

- `dom`：挂载宿主节点
- `triggerRender(trig)`：挂载触发区内容并可返回清理函数
- `popRender(tip)`：挂载气泡内容并可返回清理函数
- 可选配置对象 `{ pos = 'top', cls = '' }`：弹出方向，支持 `'top'`、`'bottom'`、`'left'`、`'right'`，以及附加类名
- 返回 `[setOpen, unmount]`：`setOpen(open, extra_cls)` 用于受控开关及附加状态类（如 `'Done'`），`unmount()` 用于卸载清理
