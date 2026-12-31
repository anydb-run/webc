# 標籤頁切換組件（支援無縫凹角與持久化）

跨平台標籤欄元件，支援純導航切換、自訂標籤渲染以及帶有內容面板的無縫凹角頁籤視圖。

僅需短底線標籤列時使用 [TabLine](https://webc.site/zh/ui/TabLine)。兩者共用選中狀態與鍵盤操作。左右方向鍵循環切換，`Home` 與 `End` 移至首尾。

## 接入要點

每項至少提供值和標籤。需要自訂內容時再傳 `renderPanel(panel)` 和 `labelRender(button)`。`setVal(value)` 在值變化時預設觸發 `onChange(value)`，只同步介面時用 `setVal(value, false)`。卸載時呼叫 `unmount()`。

## 使用範例

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## 參數與返回值

- 掛載宿主節點
- `item_li`：標籤設定陣列 `[[val, label, renderPanel?, labelRender?], ...]`，`label` 固定為字串，`labelRender(btn)` 可用於按鈕內掛載自訂內容
- `active_val`：預選中項目值
- `onChange(val)`：選取項目變更回調
- store_key：可選 `localStorage` 持久化鍵名
- 第六個參數 `lazy` 預設為 `false`。傳入 `true` 後，每個面板首次選中時才執行 `renderPanel`，切走再回來會保留已輸入的內容。需要非同步載入時，面板回呼可直接回傳 [lazyMount](../lazyMount/) 的清理函式。
- 回傳 `[setVal, setLabels, unmount]`：主動切換函式、按位置更新標籤文字的函式 `setLabels([label, ...])` 以及清理函式
