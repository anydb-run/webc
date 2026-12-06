# 全域命令面板搜尋元件

圓形毛玻璃搜尋按鈕搭配彈出式篩選面板，支援 `/` 與 `Cmd+K` 快速鍵、鍵盤上下選取及行動裝置軟鍵盤自適應佈局。

## 使用範例

```js
const unmount = Search(
  nav_right,
  () => [['Copy', '一鍵複製元件', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## 參數與匯出

- 預設匯出 `Search(dom, listGet, pop_dom, onPick)`：掛載搜尋按鈕及全域快速鍵，回傳 `unmount()`
- 命名匯出 `searchOpen(pop_dom, listGet, onPick, onClose)`：直接彈出搜尋面板並回傳關閉函式
- `listGet`：支援陣列或回傳 `[name, brief, href?]` 清單的同步/異步函式
