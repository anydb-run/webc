# 浮動標籤液態玻璃輸入框

以純 CSS 實現的浮動標籤輸入框，未輸入時標籤置中並作為佔位提示；取得焦點或已有內容時，平滑縮放並上浮至頂部成為標籤；同時匯出輕量掛載函式，切換語言時可在原地重新載入標籤與提示，且不會遺失輸入內容與焦點。

## 使用範例

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

靜態 HTML 頁面也可直接撰寫如下結構，以複用純 CSS 樣式：

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## 介面與參數

- `Input(dom, val = '', type = 'text', cls = '')`：向 `dom` 掛載 `<label class="Input">`，並回傳 `[ipt, set, unmount]`
- `ipt`：原生 `<input>` 元素，可直接讀寫 `.value` 或設定 `.disabled = true`
- `set(label, hint?)`：原地更新浮動標籤文字；傳入 `hint` 時會同步更新取得焦點時的次要提示（未傳入或為空值時，自動維持 `' '` 以觸發 CSS 狀態切換）
- `unmount()`：卸載節點並進行清理

## 樣式類別與狀態說明

- `.Input`：預設高度為 `52px` 的液態玻璃浮標輸入框，支援 RTL 邏輯定位與懸浮焦點光暈
- `.Input.Sm`：緊湊型設計，高度為 `42px`、圓角為 `10px`，適用於工具列與表單組合行
- `.Input.Mono`：輸入內容切換為等寬字體 `--font-mono`，標籤則維持使用一般的無襯線字體
- `.Input.Err`：錯誤驗證狀態，外框、焦點光暈、游標與浮動標籤都會統一切換為警示紅色
- `input:disabled`：自動呈現停用狀態，背景為半透明灰色，游標亦會呈現停用樣式
