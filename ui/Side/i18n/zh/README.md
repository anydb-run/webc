# Side 侧边抽屉面板

玻璃拟态滑出式侧边抽屉组件，内置 `ui/Scroll` 虚拟滚动与遮罩关闭、Esc 快捷键及移动端滑动手势关闭。

## 接入要点

传入宿主和 `render(body, close)` 创建抽屉，调用 `open()` 显示。`close()` 隐藏抽屉并保留内容，可选的 `onClose()` 随之执行。永久移除时调用 `unmount()`，一并执行内容渲染函数返回的清理逻辑。

## 用法

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = '抽屉内容'
  item.onclick = close
  body.append(item)
})

side.open()
```

## 参数

- `dom`：挂载抽屉节点的父容器
- `render(body, close)`：内容渲染回调，可返回清理函数
- `side`：滑出方向，可选 `'left'`（默认）、`'right'`、`'top'`、`'bottom'`
- `onClose`：关闭时触发的回调

返回 `{ open, close, toggle, isOpen, body, sync, unmount }`。
