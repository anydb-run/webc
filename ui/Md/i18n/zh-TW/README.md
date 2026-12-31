# 輕量安全的 Markdown 渲染元件

將 Markdown 文字渲染為無縫畫布排版節點，過濾危險的連結協定，並內嵌 `Code` 程式碼區塊與複製按鈕。

## 接入要點

傳入容器和 Markdown 文字即可顯示正文，代碼區塊和複製按鈕由元件掛載。若呼叫方已產生靜態 HTML，使用 `mdHydrate(root)` 接管代碼區塊，避免重複渲染正文。

## 使用範例

```js
const [setMd, unmount] = Md(host, '# 標題\n\n正文內容')
```

代碼文字會立即顯示。遇到代碼區塊時再載入 `Code` 和 `Copy`，等待期間右上角顯示小號 `Load`。載入失敗仍可手動選取文字。透過 [markdown](https://webc.site/zh/ui/markdown) 的 `mdOptions()` 建立渲染選項，傳給第四個參數。呼叫 `setMd(next_md, next_opt)` 更新內容，解除掛載時呼叫 `unmount()`。

## 同一篇文件中的多張流程圖

每張圖獨立寫在一個 `mermaid` 程式碼區塊中。第一張圖會觸發渲染器下載，其他圖則共用同一個載入。等待期間，每張圖的位置都會顯示 [Load](../Load/)。沒有流程圖的文章不會下載渲染器。

例如，以下兩張圖可以使用相同的節點編號，彼此不會互相影響。

```mermaid
flowchart LR
  A[編輯文章] ==>|儲存| B[產生頁面]
```

```mermaid
graph LR
  A[開啟頁面] ==>|依需載入| B[顯示流程圖]
```

模組載入失敗、圖表類型不支援，或圖中沒有節點時，會保留對應的原始碼。更新正文或解除安裝元件後，舊的載入任務不會覆寫新內容。

## 參數與匯出

- 預設匯出 `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`：掛載文件容器並回傳 `[setMd, unmount]`。`setMd(next_md, next_opt)` 取代正文和選項。
- `codeMount(host, code, lang)` 可自訂程式碼區塊。`host` 是程式碼區塊的佔位節點，`code` 是程式碼文字，`lang` 是圍欄語言識別碼。回傳值的第二個項目會當成解除安裝函式。傳入此回調會接管所有程式碼區塊，包含流程圖。
- `opt` 接受 [markdown](https://webc.site/zh/ui/markdown) 的渲染選項，包括 `breaks`、`strip_h1`、`heading_ids`、`ext_blank`、`href_prefix`、`src_prefix`、`hrefResolve`、`mathRender` 和 `font_url`。
- 可選回調 `onTitle(title)` 在首次渲染和每次取代正文時同步收到首行一級標題。沒有標題時收到空字串。可直接用於更新彈窗標題。
- 若只需讀取標題和元資料，從 `@webc.site/ui/markdown.js` 匯入 `mdBrief`，可避免載入元件樣式。
- 命名匯出 `mdSplit(md_text = '')`：擷取首個 `# ` 標題作為簡介，回傳 `[brief, body, meta]`。
- 命名匯出 `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`：直接將內容渲染至指定節點並回傳清理函式。
- 命名匯出 `mdHydrate(root)`：分別為靜態頁面中的流程圖與一般程式碼區塊載入渲染器和複製按鈕。回傳的解除安裝函式會還原原始節點。
