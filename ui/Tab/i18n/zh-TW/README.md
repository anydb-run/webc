# 標籤頁切換組件（支援無縫凹角與持久化）

跨平台標籤欄組件，支援純導航切換、函數式動態標籤與帶有內容面板的無縫凹角頁籤視圖。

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
- `item_li`：標籤設定陣列 `[[val, label, renderPanel?], ...]`，其中 `label` 支援字串或函式
- `active_val`：預選中項目值
- `onChange(val)`：選取項目變更回調
- store_key：可選 `localStorage` 持久化鍵名
- 返回 `[setVal, setLabels, unmount]`：主動切換函數、標籤文字原地更新函數與清理函數
