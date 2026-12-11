# 輕量玻璃態懸浮氣泡提示組件

圍繞觸發元素掛載上下左右四向懸浮提示氣泡，懸停、聚焦或受控激活時平滑顯現。

## 使用範例

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## 參數與返回值

- `dom`：掛載宿主節點
- `triggerRender(trig)`：掛載觸發區內容並可返回清理函數
- `popRender(tip)`：掛載氣泡內容並可返回清理函數
- `pos`：彈出方向，支援 `'top'`、`'bottom'`、`'left'`、`'right'`，預設 `'top'`
- `cls`：附加至根節點的額外類別名
- 返回 `[setOpen, unmount]`：`setOpen(open, extra_cls)` 用於受控開關及附加狀態類別（如 `'Done'`），`unmount()` 用於卸載清理
