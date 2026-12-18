# 液態玻璃下拉選擇器

純函數自訂的霧面玻璃懸浮下拉選擇控件，支援執行時動態更新選項文案、鍵盤方向鍵切換與外部點擊關閉。

## 使用範例

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## 參數與傳回值

- `dom`：掛載宿主節點
- `opt_li`：選項元組列表 `[[value, label, meta?], ...]`，`meta` 為右側弱化顯示的輔助文字，例如篇數，使用等寬數字
- `val`：預設選中值
- 選項節點帶有 `data-val`（值）、`.OptTxt`（文案）與可選 `.OptMeta`（輔助文字），便於克隆後依 DOM 重新水合
- `onChange(val)`：選項變化回調
- 回傳 `{ setVal, getVal, setOpts, unmount }`：設定值、取值、動態更新選項與卸載清理函數
