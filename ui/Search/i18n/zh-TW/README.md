# 全域命令面板搜尋元件

圓形毛玻璃搜索按鈕搭配彈出式篩選面板，支援 `/` 與 `Cmd+K` 快捷鍵、語言切換時自動無刷新更新搜索資料源、鍵盤上下選擇及行動裝置軟鍵盤自適應佈局。

## 接入要點

打開面板即可輸入。元件會同時載入搜尋清單模組與資料，等待時顯示 `Load`，失敗後可重試。選取結果時 `onPick(item)` 會收到完整項目，由應用程式決定如何導航。只想打開一次面板時呼叫 `searchOpen`，並儲存它傳回的關閉函式。

## 使用範例

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

如果資料來自元件詞典，可直接在詞典回調內初始化。語言變更時重新呼叫 `init`，已開啟的面板會以新清單刷新結果，並保留搜尋文字。

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

關閉頁面時先呼叫 `un_i18n()` 解除外部訂閱，再呼叫 `unmount()` 關閉面板並釋放快速鍵。

## 參數與匯出

- 呼叫 `Search(dom, pop_dom, onPick?)` 掛載搜尋按鈕與快速鍵，回傳 `[init, unmount]`。以 `init(sourceGet)` 設定或更換載入函式。
- 具名匯出 `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`：直接彈出搜尋面板並回傳關閉函式
- `sourceGet(lang, signal)` 接收語言代碼與可選的取消訊號，回傳條目陣列或解析為該陣列的 Promise。每項為 `[name, brief, href?]`，分別是名稱、簡介與可選連結。無結果時回傳 `[]`。切換語言、更換資料來源或關閉面板時會中斷舊訊號，遲到的結果不會覆蓋新清單。
- `onPick(item)` 接收選中的完整條目，無需回傳值。元件呼叫後會立即關閉面板。
