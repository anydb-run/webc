# Side 侧边抽屉面板

玻璃擬態滑出式側邊抽屜組件，內置 `ui/Scroll` 虛擬滾動與遮罩關閉、Esc 快捷鍵及移動端滑動手勢關閉。

## 接入要點

傳入宿主和 `render(body, close)` 建立抽屜，呼叫 `open()` 顯示。`close()` 隱藏抽屜並保留內容，可選的 `onClose()` 隨之執行。永久移除時呼叫 `unmount()`，一併執行內容渲染函數回傳的清理邏輯。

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
