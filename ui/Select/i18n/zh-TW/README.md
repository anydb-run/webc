# 輕量原生下拉選取器

使用透明原生 `select` 疊加中性玻璃質感標籤的輕量下拉控制項，兼顧桌面與行動端原生彈出體驗。

## 使用範例

```js
const [setVal, getVal, unmount] = Select(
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
- 傳回 `[setVal, getVal, unmount]`：設值、取值與卸載清理函式
