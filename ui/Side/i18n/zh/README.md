# Side 侧边抽屉面板

玻璃拟态滑出式侧边抽屉组件，内置 `ui/Scroll` 虚拟滚动与遮罩关闭、Esc 快捷键及移动端滑动手势关闭。

## 用法

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(
  document.body,
  (body, close) => {
    const item = document.createElement('div')
    item.textContent = '抽屉内容'
    item.onclick = close
    body.append(item)
  },
  { side: 'left' }
)

side.open()
```

## 参数

- `dom`：挂载抽屉节点的父容器
- `render(body, close)`：内容渲染回调，可返回清理函数
- 可选配置对象 `{ side = 'left', onClose = null }`：滑出方向（`'left'`、`'right'`、`'top'`、`'bottom'`）与关闭回调

返回 `{ open, close, toggle, isOpen, body, sync, unmount }`。
