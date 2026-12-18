# 全域命令面板搜尋元件

圓形毛玻璃搜索按鈕搭配彈出式篩選面板，支援 `/` 與 `Cmd+K` 快捷鍵、語言切換時自動無刷新更新搜索資料源、鍵盤上下選擇及行動裝置軟鍵盤自適應佈局。

## 使用範例

```js
// 方式一：傳入 (lang) => 列表載入器，切換語言時自動無刷新更新資料
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// 方式二：搭配 $i18n 主動推送最新載入函數（面板開啟期間即時生效）
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## 參數與匯出

- 預設匯出 `Search(dom, source, pop_dom, onPick)`：掛載搜尋按鈕及全局快速鍵，回傳 `[setList, unmount]`，`setList(nextSource)` 同樣接受載入函數
- 命名匯出 `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`：直接彈出搜尋面板並回傳關閉函數
- `source(lang)`：回傳 `[name, brief, href?]` 清單或 Promise 的載入函數，切換語言時自動重新呼叫
