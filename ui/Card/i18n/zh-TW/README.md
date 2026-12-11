# 無縫霧面玻璃卡片與清單

半透明玻璃質感的連結/操作卡片及自適應網格清單，懸停時右側會浮現細箭頭並支援啟動狀態高亮。

## 使用範例

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', '一鍵複製組件', '/Copy']],
  ([name]) => console.log(name)
)
```

## 參數與匯出

- 預設匯出 `Card(dom, item_li, onPick)`：掛載卡片網格，每個項目為 `[name, brief, href?]`，回傳 `[setList, setActive, unmount]`
- 命名匯出 `cardOne(dom, name, brief, href, onTap)`：掛載單張卡片並回傳 `unmount()`
