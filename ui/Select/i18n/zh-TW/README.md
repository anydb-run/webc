# 液態玻璃下拉選擇器

純函數自訂的霧面玻璃懸浮下拉選擇控件，支援執行時動態更新選項文案、鍵盤方向鍵切換與外部點擊關閉。

## 接入要点

用 `[value, label, meta?]` 表示一項。使用者選擇後觸發 `onChange(value)`。程式呼叫 `setVal(value)` 預設靜默更新，需同步通知時傳 `setVal(value, true)`。`init(opt_li, val?)` 同步更新選項與選中值，省略值時保留仍然有效的選擇，否則選中首項，解除安裝時呼叫 `unmount()`。

## 使用範例

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## 參數與傳回值

- `dom`：掛載宿主節點
- `opt_li`：選項元組列表 `[[value, label, meta?], ...]`，`meta` 為右側弱化顯示的輔助文字，例如篇數，使用等寬數字
- `val`：預設選中值
- 選項節點帶有 `data-val`（值）、`.OptTxt`（文案）與可選 `.OptMeta`（輔助文字），便於克隆後依 DOM 重新水合
- `onChange(val)`：選項變化回調
- `Select(dom, onChange?)` 返回 `{ init, setVal, getVal, unmount }`。`getVal()` 讀取目前值，`init` 不觸發 `onChange`。
