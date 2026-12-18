# 標籤頁切換組件（支援無縫凹角與持久化）

跨平台標籤欄元件，支援純導航切換、自訂標籤渲染以及帶有內容面板的無縫凹角頁籤視圖。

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
- 回傳 `[setVal, setLabels, unmount]`：主動切換函式、按位置更新標籤文字的函式 `setLabels([label, ...])` 以及清理函式
