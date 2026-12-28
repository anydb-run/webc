# 輕量玻璃態懸浮氣泡提示組件

提示氣泡可放在觸發元素的上方、下方、左方或右方。滑鼠懸停或鍵盤聚焦時顯示，滑鼠點擊後移開即可隱藏。需保持氣泡可見或與內容互動時，呼叫 `setOpen(true)`，用完後呼叫 `setOpen(false)` 解除固定。

## 接入要點

需要兩個渲染函數，分別建立觸發區與氣泡內容。兩者皆可回傳清理函數。手動控制時用 `setOpen(true, cls)` 開啟並附加狀態樣式，`setOpen(false)` 關閉，`unmount()` 釋放兩個區域。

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
- `pos`：彈出方向，支援 `'top'`、`'bottom'`、`'left'`、`'right'`，預設 `'top'`。使用 `'start'` 或 `'end'` 時，氣泡會隨頁面的書寫方向自動切換邊位。
- `cls`：附加至根節點的額外類別名
- 返回 `[setOpen, unmount]`：`setOpen(open, extra_cls)` 用於受控開關及附加狀態類別（如 `'Done'`），`unmount()` 用於卸載清理
