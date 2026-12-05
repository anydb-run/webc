# 標籤頁切換元件（支援選選面板與本機持久化）

跨平台標籤欄元件，支援純導航標籤切換以及帶有內容面板的標籤頁檢視。

## 使用範例

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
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
- 回傳 `[setVal, unmount]`：主動切換函數與清理函數
