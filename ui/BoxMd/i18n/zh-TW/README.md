# 在彈窗中閱讀 Markdown

執行 `webc add BoxMd`，可用於展示使用者協議、說明文件和說明頁。呼叫時傳入 Markdown 檔案位址。

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` 複用 [Box](https://webc.site/zh/ui/Box) 和 [Md](https://webc.site/zh/ui/Md)。預設掛載到頁面根節點，關閉時恢復原焦點，`await BoxMd(url)` 會傳回 `false`。彈窗僅用於閱讀，關閉時不會送出同意記錄。

- 元件會使用 `GET` 請求檔案位址，當伺服器端成功回應時，直接傳回 Markdown 文字。元件透過 `Response.text()` 讀取正文，若發生網路異常或非 2xx 回應，則會顯示重試按鈕。
- 位址中的 `$LANG` 會取代為目前語言，例如 `/legal/zh/terms.md`。彈窗內切換語言時會重新載入，舊的請求會中斷。
- 檔案的第一行一級標題會顯示在正文上方。相對連結和圖片以檔案目錄為基準。
- 彈窗最高佔視口高度的 76%，正文捲動區最高佔 68%。短檔案會依內容收縮，長檔案則透過 [Scroll](https://webc.site/zh/ui/Scroll) 的虛擬捲動列進行捲動，支援拖曳、滾輪和觸控。
- 開啟彈窗時會立即顯示 [Load](https://webc.site/zh/ui/Load)，同時請求檔案並按需載入、渲染和捲動元件。載入失敗時可以重試。按下 `Esc` 只會關閉最上層的彈窗。如需手動關閉，可使用命名匯出 `mdDialog(url, dom?)`，其會傳回 `[result, close]`。呼叫 `close()` 關閉彈窗，並使用 `await result` 等待彈窗結束。
