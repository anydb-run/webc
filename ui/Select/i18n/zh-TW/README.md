# 液態玻璃下拉選擇器

純函數自訂的霧面玻璃懸浮下拉選擇控件，支援執行時動態更新選項文案、鍵盤方向鍵切換與外部點擊關閉。

## 使用範例

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## 參數與傳回值

- `dom`：掛載宿主節點
- `opt_li`：選項清單，支援字串陣列或 `[value, label]` 二維陣列
- `val`：預設選中值
- `onChange(val)`：選項變化回調
- 回傳 `{ setVal, getVal, setOpts, unmount }`：設定值、取值、動態更新選項與卸載清理函數
