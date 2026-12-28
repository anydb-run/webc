# 輕量安全的 Markdown 渲染元件

將 Markdown 文字渲染為無縫畫布排版節點，過濾危險的連結協定，並內嵌 `Code` 程式碼區塊與複製按鈕。

## 接入要點

傳入容器和 Markdown 文字即可顯示正文，代碼區塊和複製按鈕由元件掛載。若呼叫方已產生靜態 HTML，使用 `mdHydrate(root)` 接管代碼區塊，避免重複渲染正文。

## 使用範例

```js
const [setMd, unmount] = Md(host, '# 標題\n\n正文內容')
```

代碼文字會立即顯示。遇到代碼區塊時再載入 `Code` 和 `Copy`，等待期間右上角顯示小號 `Load`。載入失敗仍可手動選取文字。透過 [markdown](https://webc.site/zh/ui/markdown) 的 `mdOptions()` 建立渲染選項，傳給第四個參數。呼叫 `setMd(next_md, next_opt)` 更新內容，解除掛載時呼叫 `unmount()`。

## 參數與匯出

- 預設匯出 `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`：掛載文件容器並回傳 `[setMd, unmount]`。`setMd(next_md, next_opt)` 取代正文和選項。
- `codeMount(host, code, lang)` 可自訂代碼區塊。`host` 是代碼區塊佔位節點，`code` 是代碼文字，`lang` 是圍欄語言識別碼。回傳值的第二項作為解除掛載函式。省略時使用內建 `Code` 與複製按鈕。
- `opt` 接受 [markdown](https://webc.site/zh/ui/markdown) 的渲染選項，包括 `breaks`、`strip_h1`、`heading_ids`、`ext_blank`、`href_prefix`、`src_prefix`、`hrefResolve`、`mathRender` 和 `font_url`。
- 可選回調 `onTitle(title)` 在首次渲染和每次取代正文時同步收到首行一級標題。沒有標題時收到空字串。可直接用於更新彈窗標題。
- 若只需讀取標題和元資料，從 `@webc.site/ui/markdown.js` 匯入 `mdBrief`，可避免載入元件樣式。
- 命名匯出 `mdSplit(md_text = '')`：擷取首個 `# ` 標題作為簡介，回傳 `[brief, body, meta]`。
- 命名匯出 `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`：直接將內容渲染至指定節點並回傳清理函式。
- 命名导出 `mdHydrate(root)`：為靜態渲染的 `pre.MdCode` 代碼區塊自動包覆容器並掛載 `Copy` 複製按鈕，傳回解除安裝函式
