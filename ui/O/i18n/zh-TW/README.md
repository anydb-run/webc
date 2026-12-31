# 藍色圓環區塊小標題

帶有 `#0071e3` 藍色空心圓環標記的輕量章節標題，支援在右側掛載附加控制項插槽。

## 接入要點

只傳 `O(dom, title)` 即可產生小節標題。需要在右側放操作按鈕時提供 `rightRender(extra)`，把事件解綁函數作為回傳值交給標題組件清理。`setTitle(text)` 更新標題時保留右側內容。

## 使用範例

```js
const [setTitle, unmount] = O(section_el, '組件文件')
```

## 參數與回傳值

- `dom`：掛載宿主節點
- `title`：標題文字
- `rightRender(extra)`：選填的右側插槽渲染函式，可回傳清理函式
- 回傳 `[setTitle, unmount]`：標題更新函式與卸載清理函式
